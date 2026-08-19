sed -i '/import { BarcodeCenterView }/a \
import { SuppliersView } from "./components/views/SuppliersView";\
import { CustomersView } from "./components/views/CustomersView";\
import { EmployeesView } from "./components/views/EmployeesView";\
' src/App.tsx

sed -i '/{activeTab === '"'reports'"' && (/i \
          {activeTab === '"'suppliers'"' && (\
            <SuppliersView suppliers={suppliers} purchaseOrders={purchaseOrders} />\
          )}\
          {activeTab === '"'customers'"' && (\
            <CustomersView customers={customers} salesOrders={salesOrders} />\
          )}\
          {activeTab === '"'employees'"' && (\
            <EmployeesView staff={staffMembers} />\
          )}\
' src/App.tsx
