import { useQuery } from "@tanstack/react-query";
import { getCostData, optimize } from "@/services/api";

export function useCostData() {
  return useQuery({ queryKey: ["cost-data"], queryFn: getCostData });
}

export function useRecommendations() {
  return useQuery({ queryKey: ["recommendations"], queryFn: optimize });
}