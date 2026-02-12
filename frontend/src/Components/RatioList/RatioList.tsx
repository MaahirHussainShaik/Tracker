import React from "react";

type RatioRow<T> = {
  label: string;
  subTitle?: string;
  render: (data: T) => React.ReactNode;
};

type Props<T> = {
  config: Array<RatioRow<T>>;
  data: T;
};

function RatioList<T>({ config, data }: Props<T>) {
  return (
    <div className="bg-white shadow rounded-lg ml-4 mt-4 mb-4 p-4 sm:p-6 w-full">
      <ul className="divide-y divide-gray-200">
        {config.map((row) => (
          <li key={row.label} className="py-6 sm:py-6">
            <div className="flex items-center space-x-4">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {row.label}
                </p>
                {row.subTitle ? (
                  <p className="text-sm text-gray-500 truncate">{row.subTitle}</p>
                ) : null}
              </div>
              <div className="inline-flex items-center text-base font-semibold text-gray-900">
                {row.render(data)}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RatioList;
