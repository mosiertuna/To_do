
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FilterType } from "@/lib/data";
import { Filter } from "lucide-react";
import React from "react";

const StatsAndFilters = ({
    completedTasksCount = 0,
    activeTaskCount = 0,
    filter = "all",
    onFilterChange
}) => {
    return (
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex gap-3">
                <Badge
                    variant="secondary"
                    className="bg-blue-100 text-blue-800 border-blue-300"
                >
                    {activeTaskCount} {FilterType.active}
                </Badge>

                <Badge
                    variant="secondary"
                    className="bg-green-100 text-green-800 border-green-300"
                >
                    {completedTasksCount} {FilterType.completed}
                </Badge>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
                {Object.keys(FilterType).map((type) => {
                    return (
                        <Button
                            key={type}
                            variant={filter === type ? "default" : "ghost"}
                            size="sm"
                            className={`capitalize ${filter === type ? 'bg-blue-600 text-white hover:bg-blue-700' : 'text-blue-600 hover:bg-blue-50'}`}
                            onClick={() => onFilterChange(type)}
                        >
                            <Filter className="size-4" />
                            {FilterType[type]}
                        </Button>
                    );
                })}
            </div>
        </div>
    );
};

export default StatsAndFilters;