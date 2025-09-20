import { Badge } from "./ui/badge";

interface Product {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  status: 'sufficient' | 'low' | 'out';
}

interface InventoryTableProps {
  products: Product[];
}

export function InventoryTable({ products }: InventoryTableProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'sufficient':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Đủ hàng</Badge>;
      case 'low':
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Sắp hết</Badge>;
      case 'out':
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Hết hàng</Badge>;
      default:
        return <Badge>Không xác định</Badge>;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Danh sách sản phẩm</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Mã SP</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Tên sản phẩm</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Danh mục</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Số lượng</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Đơn vị</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b last:border-b-0 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-900">{product.id}</td>
                  <td className="py-3 px-4 text-gray-900">{product.name}</td>
                  <td className="py-3 px-4 text-gray-600">{product.category}</td>
                  <td className="py-3 px-4 text-gray-900">{product.quantity}</td>
                  <td className="py-3 px-4 text-gray-600">{product.unit}</td>
                  <td className="py-3 px-4">{getStatusBadge(product.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}