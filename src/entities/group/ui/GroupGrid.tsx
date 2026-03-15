import { useQuery } from "@tanstack/react-query";
import { getGroups } from "../api/groupApi.ts";
import Skeleton from "react-loading-skeleton";
import GroupCard from "./GroupCard.tsx";

const GroupGrid = () => {
  const {
    data: groups,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["groups"],
    queryFn: getGroups,
  });

  return (
    <>
      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md">
          <p className="text-red-700">
            Что-то пошло не так при загрузке: {error.message}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-2xl border border-[var(--color-secondary)] shadow-sm flex flex-col gap-3"
              >
                <Skeleton width="40%" height={24} />
                <Skeleton width="100%" height={16} count={2} className="mt-2" />
                <div className="mt-auto pt-4 flex justify-between items-center border-t border-[var(--color-background)]">
                  <Skeleton width="30%" height={20} />
                </div>
              </div>
            ))
          : groups?.map((group) => (
              <div key={group.id}>
                <GroupCard {...group}></GroupCard>
              </div>
            ))}
      </div>

      {!isLoading && !error && groups?.length === 0 && (
        <div className="w-full py-16 flex flex-col items-center justify-center text-center bg-white rounded-2xl border border-[var(--color-secondary)] border-dashed">
          <div className="w-16 h-16 bg-[var(--color-background)] rounded-full flex items-center justify-center mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-[var(--color-text-secondary)]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-[var(--color-text)]">
            Список групп пуст
          </h3>
        </div>
      )}
    </>
  );
};

export default GroupGrid;
