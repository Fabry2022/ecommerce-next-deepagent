import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function AdminOrdersPage() {
    return (
        <>
            <div className="flex items-center justify-between">
                <h1 className="text-lg font-semibold md:text-2xl">Orders</h1>
            </div>
            <div className="border shadow-sm rounded-lg">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Order ID</TableHead>
                            <TableHead>Customer</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Total</TableHead>
                            <TableHead className="text-right">Date</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {/* Placeholder Row */}
                        <TableRow>
                            <TableCell className="font-medium">ORD-001</TableCell>
                            <TableCell>John Doe</TableCell>
                            <TableCell>
                                <Badge>Paid</Badge>
                            </TableCell>
                            <TableCell>$299.99</TableCell>
                            <TableCell className="text-right">Jan 1, 2024</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell className="font-medium">ORD-002</TableCell>
                            <TableCell>Alice Smith</TableCell>
                            <TableCell>
                                <Badge variant="secondary">Pending</Badge>
                            </TableCell>
                            <TableCell>$150.00</TableCell>
                            <TableCell className="text-right">Jan 2, 2024</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </div>
        </>
    );
}
