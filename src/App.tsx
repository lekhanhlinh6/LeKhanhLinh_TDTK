import { Search, Package, AlertTriangle, XCircle } from "lucide-react";
import { Input } from "./components/ui/input";
import { StatsCard } from "./components/StatsCard";
import { InventoryTable } from "./components/InventoryTable";

const sampleProducts = [
  {
    id: "SP001",
    name: "Gạo ST25",
    category: "Ngũ cốc",
    quantity: 150,
    unit: "bao",
    status: "sufficient" as const
  },
  {
    id: "SP002", 
    name: "Dầu ăn Neptune",
    category: "Dầu ăn",
    quantity: 30,
    unit: "chai",
    status: "low" as const
  },
  {
    id: "SP003",
    name: "Đường trắng",
    category: "Gia vị", 
    quantity: 200,
    unit: "kg",
    status: "sufficient" as const
  },
  {
    id: "SP004",
    name: "Nước mắm Phú Quốc",
    category: "Gia vị",
    quantity: 25,
    unit: "chai", 
    status: "low" as const
  },
  {
    id: "SP005",
    name: "Mì tôm Hảo Hảo",
    category: "Thực phẩm khô",
    quantity: 500,
    unit: "gói",
    status: "sufficient" as const
  },
  {
    id: "SP006",
    name: "Thịt heo ba chỉ",
    category: "Thịt tươi", 
    quantity: 15,
    unit: "kg",
    status: "out" as const
  }
];

export default function App() {
  const totalProducts = sampleProducts.length;
  const lowStockProducts = sampleProducts.filter(p => p.status === 'low').length;
  const outOfStockProducts = sampleProducts.filter(p => p.status === 'out').length;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-semibold text-gray-900">Theo dõi tồn kho</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input 
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              className="pl-10 w-80"
            />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatsCard
            title="Tổng sản phẩm"
            value={totalProducts}
            subtitle="sản phẩm trong kho"
            icon={Package}
            iconColor="text-blue-600"
            bgColor="bg-blue-100"
          />
          <StatsCard
            title="Sắp hết hàng"
            value={lowStockProducts}
            subtitle="sản phẩm cần nhập thêm"
            icon={AlertTriangle}
            iconColor="text-yellow-600"
            bgColor="bg-yellow-100"
          />
          <StatsCard
            title="Hết hàng"
            value={outOfStockProducts}
            subtitle="sản phẩm cần nhập gấp"
            icon={XCircle}
            iconColor="text-red-600"
            bgColor="bg-red-100"
          />
        </div>

        {/* Inventory Table */}
        <InventoryTable products={sampleProducts} />
      </div>
    </div>
  );
}