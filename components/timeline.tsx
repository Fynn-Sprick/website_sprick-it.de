interface TimelineItem {
  year: string
  title: string
  description: string
}

interface TimelineProps {
  items: TimelineItem[]
}

export function Timeline({ items }: TimelineProps) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700 transform -translate-x-1/2"></div>

      <div className="space-y-12">
        {items.map((item, index) => (
          <div
            key={index}
            className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
          >
            <div className="md:w-1/2 md:pr-8 md:pl-0 pl-12 pb-8 md:pb-0">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border">
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-500 dark:text-gray-400">{item.description}</p>
              </div>
            </div>
            <div className="absolute left-0 md:left-1/2 top-0 flex items-center justify-center transform -translate-x-1/2">
              <div className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center z-10">
                <span className="text-xs font-bold">{item.year}</span>
              </div>
            </div>
            <div className="md:w-1/2"></div>
          </div>
        ))}
      </div>
    </div>
  )
}
