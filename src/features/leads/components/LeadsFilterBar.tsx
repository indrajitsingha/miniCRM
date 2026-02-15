import { Input } from "../../../components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../../../components/ui/select";

interface Props {
    search: string;
    status: string;
    sortBy: string;
    onSearchChange: (val: string) => void;
    onStatusChange: (val: string) => void;
    onSortChange: (val: string) => void;
}

export function LeadsFilterBar({
    search,
    status,
    sortBy,
    onSearchChange,
    onStatusChange,
    onSortChange,
}: Props) {
    return (
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <Input
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search leads..."
                className="w-full sm:w-[300px]"
            />
            <Select value={status} onValueChange={onStatusChange}>
                <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="New">New</SelectItem>
                    <SelectItem value="Qualified">Qualified</SelectItem>
                    <SelectItem value="Won">Won</SelectItem>
                    <SelectItem value="Lost">Lost</SelectItem>
                </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={onSortChange}>
                <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Sort By" />

                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="createdAt">Created At</SelectItem>
                    <SelectItem value="lastActivity">Last Activity</SelectItem>
                </SelectContent>
            </Select>
        </div>
    );
}
