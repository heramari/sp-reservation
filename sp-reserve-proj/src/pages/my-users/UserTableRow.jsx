import { useState } from "react";
import { TrashIcon, UserIcon } from "./Icons";
import { FOCUS_RING, ICON_BTN, SELECT_ARROW, TD, TEXT_BTN } from "./Styles";

const ROLES = [
  { value: "user", label: "User" },
  { value: "faculty", label: "Faculty" },
  { value: "admin", label: "Admin" },
];

export default function UserTableRow({
  user,
  fullName,
  onChangeRole,
  onDelete,
  onView,
}) {
  const [confirming, setConfirming] = useState(false);

  return (
    <tr>
      <td className={TD + " font-semibold"}>{fullName}</td>
      <td className={TD}>{user.email}</td>
      <td className={TD}>{user.userClassification}</td>
      <td className={TD}>
        <select
          className={
            "min-w-26 cursor-pointer appearance-none rounded-lg border border-[#e5e7eb] bg-white bg-no-repeat bg-position-[right_8px_center] py-1.5 pr-7 pl-2.5 text-[12px] text-[#1f2937] " +
            FOCUS_RING
          }
          style={SELECT_ARROW}
          value={user.role}
          onChange={(e) => onChangeRole(user.userId, e.target.value)}
          aria-label={`Role for ${fullName}`}
        >
          {ROLES.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </td>
      <td className={TD}>
        <div className="flex items-center justify-end gap-1.5">
          {confirming ? (
            <>
              <span className="text-[11px] text-[#6b7280]">
                Delete this user?
              </span>
              <button
                type="button"
                className={TEXT_BTN + " bg-[#d40000] text-white hover:bg-[#b30000]"}
                onClick={() => onDelete(user)}
              >
                Delete
              </button>
              <button
                type="button"
                className={TEXT_BTN + " bg-[#f3f4f6] text-[#1f2937] hover:bg-[#e5e7eb]"}
                onClick={() => setConfirming(false)}
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className={ICON_BTN + " text-[#1f2937] hover:bg-[#f3f4f6]"}
                onClick={() => onView(user)}
                aria-label={`View ${fullName}`}
                title="View profile"
              >
                <UserIcon />
              </button>
              <button
                type="button"
                className={ICON_BTN + " text-[#d40000] hover:bg-[#fef2f2]"}
                onClick={() => setConfirming(true)}
                aria-label={`Delete ${fullName}`}
                title="Delete user"
              >
                <TrashIcon />
              </button>
            </>
          )}
        </div>
      </td>
    </tr>
  );
}