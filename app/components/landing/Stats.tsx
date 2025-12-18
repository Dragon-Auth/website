export default function Stats() {
  const stats = [
    { value: '10M+', label: 'Active Users' },
    { value: '99.99%', label: 'Uptime SLA' },
    { value: '150+', label: 'Countries' },
    { value: '24/7', label: 'Support' },
  ];

  return (
    <div className="grid sm:grid-cols-4 gap-8 mt-24 pt-12 border-t border-gray-800">
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <div className="text-4xl mb-2 text-dragon-green font-bold">{stat.value}</div>
          <div className="text-gray-400">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
