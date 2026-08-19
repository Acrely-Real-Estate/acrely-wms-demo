import os

with open('src/components/zeta/ZetaAIPanel.tsx', 'r') as f:
    content = f.read()
    content = content.replace('import { DEMO_MODE }\nimport { ZetaIcon } from "./ZetaIcon"; from \'../../config\';', 'import { DEMO_MODE } from \'../../config\';\nimport { ZetaIcon } from "./ZetaIcon";')
    
with open('src/components/zeta/ZetaAIPanel.tsx', 'w') as f:
    f.write(content)

with open('src/components/layout/Sidebar.tsx', 'r') as f:
    content = f.read()
    content = content.replace('import { WmsModule }\nimport { ZetaIcon } from "../zeta/ZetaIcon"; from \'../../types\';', 'import { WmsModule } from \'../../types\';\nimport { ZetaIcon } from "../zeta/ZetaIcon";')
    # Also fix the empty Sparkles issue
    content = content.replace('  \n} from \'lucide-react\';', '} from \'lucide-react\';')
    
with open('src/components/layout/Sidebar.tsx', 'w') as f:
    f.write(content)
