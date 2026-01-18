import MobileCard from "@/components/MobileCard";
import mobiles from '../../data/mobile.json'


export default function ItemsPage() {
  return (
   <main className="min-h-screen bg-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-6">All Mobiles</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mobiles.map((mobile) => (
            <MobileCard key={mobile.id} mobile={mobile} />
          ))}
        </div>
      </div>
    </main>
  );
}
 