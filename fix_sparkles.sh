sed -i 's/import { X, Sparkles, CornerDownLeft/import { X, CornerDownLeft/g' src/components/zeta/ZetaAIPanel.tsx
sed -i 's/import { DEMO_MODE }/import { DEMO_MODE }\nimport { ZetaIcon } from ".\/ZetaIcon";/g' src/components/zeta/ZetaAIPanel.tsx
sed -i 's/<Sparkles className="w-6 h-6" \/>/<ZetaIcon className="w-6 h-6" \/>/g' src/components/zeta/ZetaAIPanel.tsx
sed -i 's/<Sparkles className="w-5 h-5" \/>/<ZetaIcon className="w-5 h-5" \/>/g' src/components/zeta/ZetaAIPanel.tsx

sed -i 's/Sparkles//g' src/components/layout/Sidebar.tsx
sed -i 's/import { WmsModule }/import { WmsModule }\nimport { ZetaIcon } from "..\/zeta\/ZetaIcon";/g' src/components/layout/Sidebar.tsx
sed -i 's/<Sparkles className="w-4 h-4" \/>/<ZetaIcon className="w-4 h-4" \/>/g' src/components/layout/Sidebar.tsx
