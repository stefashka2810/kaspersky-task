import type { User } from "../model/types";
import { UserDelete } from "../../../features/user-delete/user-delete";

interface UserTableRowProps {
  user: User;
  isSelected?: boolean;
  onSelect?: (id: number) => void;
}

const UserTableRow = ({
  user,
  isSelected = false,
  onSelect,
}: UserTableRowProps) => {
  return (
    <div
      className={
        "grid grid-cols-[2fr_1.5fr_2fr_1.5fr_40px] gap-4 px-4 py-3 items-center border-b border-[var(--color-background)] hover:bg-[var(--color-primary)]/10 transition-colors"
      }
    >
      <div className="flex items-center gap-3 w-full overflow-hidden whitespace-nowrap">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onSelect?.(user.id)}
          className="w-4 h-4 rounded border-gray-300 mr-2 flex-shrink-0 cursor-pointer accent-[var(--color-marked)]"
        />
        <span className="truncate font-medium text-[var(--color-text)]">
          {user.firstName} {user.lastName}
        </span>
      </div>

      <div className="truncate text-[var(--color-text)] w-full text-sm">
        {user.position || "Без должности"}
      </div>

      <div className="truncate text-[var(--color-text)] w-full text-sm font-mono">
        {user.email}
      </div>

      <div className="truncate text-[var(--color-text)] w-full text-sm">
        {user.groupName ? `${user.groupName}` : "Не состоит в группе"}
      </div>

      <div className="flex justify-end">
        <UserDelete userId={user.id} />
      </div>
    </div>
  );
};

export default UserTableRow;
