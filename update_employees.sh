sed -i 's/s.name.toLowerCase()/(s.firstName + " " + s.lastName).toLowerCase()/g' src/components/views/EmployeesView.tsx
sed -i 's/{member.name}/{member.firstName} {member.lastName}/g' src/components/views/EmployeesView.tsx
sed -i 's/{member.name.charAt(0)}/{member.firstName.charAt(0)}/g' src/components/views/EmployeesView.tsx
