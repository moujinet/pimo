interface SettingsSectionTitleProps {
  title: string;
  icon?: React.ReactNode;
}

export function SettingsSection({
  children,
  ...props
}: SettingsSectionTitleProps & { children?: React.ReactNode }) {
  return (
    <section>
      <SettingsSectionTitle {...props} />
      <div className="py-4">{children}</div>
    </section>
  );
}

export function SettingsSectionTitle({ title, icon }: SettingsSectionTitleProps) {
  return (
    <h3 className="flex items-center gap-2 text-base font-medium">
      {icon}
      {title}
    </h3>
  );
}
