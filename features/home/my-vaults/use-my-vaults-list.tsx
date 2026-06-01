import { useCallback, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { trackEvent } from '@lidofinance/analytics-matomo';
import { isAddressEqual } from 'viem';

import {
  vaultListQueryKeys,
  fetchVaults,
  VAULTS_PER_PAGE,
} from 'modules/vaults';
import { useDappStatus, useLidoSDK } from 'modules/web3';
import { StakingVaultAbi } from 'abi/staking-vault';
import { HARD_CODED_NODE_OPERATOR } from 'consts/hardcoded';
import {
  MATOMO_CLICK_EVENTS,
  MATOMO_CLICK_EVENTS_TYPES,
} from 'consts/matomo-click-events';

import { useVaultListParams } from '../use-vault-list-params';

const FETCH_ALL_PER_PAGE = 200;

export const useMyVaultsList = () => {
  const { address } = useDappStatus();
  const { publicClient, vaultModule } = useLidoSDK();
  const { isReady, params, setPage, setSort } = useVaultListParams();

  const setPageWithEvent = useCallback(
    (newPage: number) => {
      trackEvent(
        ...MATOMO_CLICK_EVENTS[
          MATOMO_CLICK_EVENTS_TYPES.clickPaginationButtonMyVaults
        ],
      );
      setPage(newPage);
    },
    [setPage],
  );

  const query = useQuery({
    queryKey: [
      ...vaultListQueryKeys(publicClient.chain.id).myVaults,
      { ...params, address },
    ] as const,
    queryFn: async ({ queryKey }) => {
      const baseParams = queryKey[4];
      const first = await fetchVaults(
        { publicClient, vaultModule },
        // We'll client-filter by nodeOperator(), so we must fetch the full set.
        { ...baseParams, page: 1, perPage: FETCH_ALL_PER_PAGE },
      );

      // RPC fallback for "by address" already returns all vaults in one shot.
      if (!first.isAPI && first.data.length >= first.total) return first;

      const pagesCount = first.pagesCount;
      if (pagesCount <= 1) return first;

      const all = [...first.data];
      for (let page = 2; page <= pagesCount; page += 1) {
        const next = await fetchVaults(
          { publicClient, vaultModule },
          { ...baseParams, page, perPage: FETCH_ALL_PER_PAGE },
        );
        all.push(...next.data);
        if (all.length >= next.total) break;
      }

      return {
        ...first,
        data: all,
        total: all.length,
        pagesCount: 1,
      };
    },
    enabled: !!address && isReady,
    placeholderData: (prevData) => {
      if (!address) return undefined;
      return prevData;
    },
  });

  const nodeOperatorsQuery = useQuery({
    queryKey: [
      ...vaultListQueryKeys(publicClient.chain.id).myVaults,
      'node-operators',
      query.data?.data?.map((v) => v.address) ?? [],
    ] as const,
    enabled: !!query.data?.data?.length,
    queryFn: async () => {
      const vaults = query.data?.data ?? [];
      const contracts = vaults.map((vault) => ({
        abi: StakingVaultAbi,
        address: vault.address,
        functionName: 'nodeOperator' as const,
      }));

      if (contracts.length === 1) {
        const only = contracts[0];
        const nodeOperator = await publicClient.readContract({
          ...only,
        });
        return new Map([[only.address, nodeOperator]]);
      }

      const results = (await publicClient.multicall({
        contracts: contracts as any,
        allowFailure: false,
      })) as unknown as `0x${string}`[];

      return new Map(contracts.map((c, i) => [c.address, results[i]]));
    },
  });

  const isAPI = !!query.data?.isAPI;
  const filteredVaults = useMemo(() => {
    const vaults = query.data?.data ?? [];
    const nodeOps = nodeOperatorsQuery.data;
    if (!nodeOps) return [];
    return vaults.filter((vault) => {
      const nodeOperator = nodeOps.get(vault.address);
      if (!nodeOperator) return false;
      return isAddressEqual(nodeOperator, HARD_CODED_NODE_OPERATOR);
    });
  }, [nodeOperatorsQuery.data, query.data?.data]);

  const paginatedVaults = useMemo(() => {
    const start = (params.page - 1) * VAULTS_PER_PAGE;
    return filteredVaults.slice(start, start + VAULTS_PER_PAGE);
  }, [filteredVaults, params.page]);

  const filteredPagesCount = Math.max(
    1,
    Math.ceil(filteredVaults.length / VAULTS_PER_PAGE),
  );

  return {
    ...query,
    isLoading:
      query.isLoading ||
      query.isPlaceholderData ||
      (query.isFetched && nodeOperatorsQuery.isLoading),
    page: params.page,
    setPage: setPageWithEvent,
    vaults: paginatedVaults,
    pagesCount: filteredPagesCount,
    nextUpdateAt: query.data?.nextUpdateAt,
    totalVaultsCount: filteredVaults.length,
    ...(isAPI
      ? {
          sortBy: params.sortBy,
          sortDir: params.sortDir,
          setSort,
        }
      : {}),
  };
};
