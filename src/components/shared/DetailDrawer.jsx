import Drawer from "../ui/Drawer";

export default function DetailDrawer({ open, onClose, title, subtitle, icon, iconColor, rows }) {
  return (
    <Drawer open={open} onClose={onClose} title={title} subtitle={subtitle} icon={icon} iconColor={iconColor}>
      <dl className="flex flex-col divide-y divide-ink-100">
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-3 gap-3 py-3 first:pt-0">
            <dt className="text-[12.5px] font-medium text-ink-400">{r.label}</dt>
            <dd className="col-span-2 text-[13.5px] text-ink-800">{r.value}</dd>
          </div>
        ))}
      </dl>
    </Drawer>
  );
}
