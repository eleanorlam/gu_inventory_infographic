import { Card, CardContent } from "@/components/ui/card";
import { ClipboardList, BarChart2, RefreshCcw, AlertTriangle } from "lucide-react";

export default function InventoryTrackingPoster() {
  return (
    <div className="bg-white text-gray-800 p-8 max-w-3xl mx-auto space-y-8">
      <div className="text-center border-b-2 border-red-600 pb-4">
        <h1 className="text-3xl font-bold text-red-700">Inventory Tracking System Documentation / Guide</h1>
        <p className="text-sm mt-2">Note: 'Updating Quantity' and 'Reordering' sheet uses Excel Macros, 
          which only runs on the Excel App with Macros enabled (.xlsm format).  </p>
      </div>

      <Card>
        <CardContent className="p-6 space-y-2">
          <h2 className="text-xl font-semibold text-red-700 flex items-center gap-2">
            <ClipboardList className="text-red-600" /> System Purpose
          </h2>
          <ul className="list-disc list-inside">
            <li>Track and optimize material usage across GU inventory.
              <li>
                <strong>Summer:</strong> Identify materials already available to avoid over-ordering and clutter.
              </li>
            <li>
              <strong>Winter:</strong> Monitor deep storage to reduce unnecessary purchases.
            </li>
              </li>
            <li>Standardize names of materials across Geering Up (e.g., references for curriculum developers, names for materials in storage)
            </li>
            
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6 space-y-3">
          <h2 className="text-xl font-semibold text-red-700 flex items-center gap-2">
            <BarChart2 className="text-red-600" /> General Inventory Sheet
          </h2>
          <p>Materials are divided into four main categories:</p>
          <ul className="list-disc list-inside">
            <li>
              <strong>General craft materials:</strong> General craft materials that are used in parts/are continuous (e.g., masking tape, popsicle sticks).
            </li>
            
             <li>
              <strong>Liquids and Powders materials:</strong> Counted in L or kG per unit respectively.
            </li>
            <li>
              <strong>Non-consumable materials:</strong> Materials returned to GU inventory.
            </li>
          </ul>
          <p>
            Use the <em>“number per unit”</em> column to define what counts as a low quantity for each item. This helps set reorder thresholds.
          </p>
          <table className="w-full border mt-4 text-sm">
            <thead className="bg-red-100">
              <tr>
                <th className="border p-2">Material</th>
                <th className="border p-2">Number of Units</th>
                <th className="border p-2">Number per Unit</th>
                <th className="border p-2">Low Quantity</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2">Popsicle sticks</td>
                <td className="border p-2">2</td>
                <td className="border p-2">200</td>
                <td className="border p-2">400</td>
              </tr>
              <tr>
                <td className="border p-2">Empty ornaments</td>
                <td className="border p-2">2</td>
                <td className="border p-2">15</td>
                <td className="border p-2">30</td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6 space-y-2">
            <h2 className="text-lg font-semibold text-red-700 flex items-center gap-2">
              <RefreshCcw className="text-red-600" /> Reordering Sheet
            </h2>
            <p>
              Displays materials that reach their reorder threshold. Press the “Reorder” button to generate the list.
            </p>
            <ul className="list-disc list-inside">
              <li>Helps plan seasonal orders (especially winter storage).</li>
              <li>Useful to understand what materials are used more frequently than other. </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 space-y-2">
            <h2 className="text-lg font-semibold text-red-700 flex items-center gap-2">
              <AlertTriangle className="text-red-600" /> Debugging Tips
            </h2>
            <ul className="list-disc list-inside">
              <li>If a line is highlighted yellow, the debugger has stopped there.</li>
              <li>Use message boxes or print statements to trace macro execution.</li>
              <li>Ensure debugger mode is off before running full scripts.</li>
              <li>Word document in Inventory Systems folder has a screenshot of macros used for reference</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
