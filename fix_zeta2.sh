sed -i 's/isOpen: boolean;/isOpen: boolean;\n  onOpen?: () => void;/g' src/components/zeta/ZetaAIPanel.tsx
sed -i 's/export const ZetaAIPanel: React.FC<ZetaAIPanelProps> = ({ isOpen, onClose }) => {/export const ZetaAIPanel: React.FC<ZetaAIPanelProps> = ({ isOpen, onClose, onOpen }) => {/g' src/components/zeta/ZetaAIPanel.tsx
sed -i 's/const btn = document.querySelector(.\[aria-label="Open Zeta AI"\].);/if (onOpen) onOpen();/g' src/components/zeta/ZetaAIPanel.tsx
sed -i 's/if (btn) (btn as HTMLButtonElement).click();//g' src/components/zeta/ZetaAIPanel.tsx
sed -i 's/<ZetaAIPanel isOpen={isZetaOpen} onClose={() => setIsZetaOpen(false)} \/>/<ZetaAIPanel isOpen={isZetaOpen} onClose={() => setIsZetaOpen(false)} onOpen={() => setIsZetaOpen(true)} \/>/g' src/App.tsx
