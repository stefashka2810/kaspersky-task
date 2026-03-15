import type { Group } from "../model/types.ts";

const GroupCard = (group: Group) => {
  return (
    <div className="group bg-white p-6 rounded-2xl border border-[var(--color-secondary)] shadow-sm hover:shadow-md hover:border-[var(--color-primary)] transition-all duration-200 flex flex-col gap-3 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-[var(--color-primary)] group-hover:bg-[var(--color-marked)] transition-colors" />
      <div className="flex justify-between items-start">
        <h2 className="text-xl font-bold text-[var(--color-text)]">
          {group.name}
        </h2>
        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-background)] text-[var(--color-text-secondary)] text-sm font-medium">
          #{group.id}
        </span>
      </div>

      <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed mt-1 flex-grow">
        {group.description || "Описание группы отсутствует"}
      </p>
    </div>
  );
};

export default GroupCard;
