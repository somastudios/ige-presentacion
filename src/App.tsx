import { ExperienceProvider, useExperience } from './state/experiencia';
import { ExploreView } from './views/Explorar';
import { PresentView } from './views/Exponer';

function Shell() {
  const { mode } = useExperience();
  return mode === 'present' ? <PresentView /> : <ExploreView />;
}

export function App() {
  return (
    <ExperienceProvider>
      <Shell />
    </ExperienceProvider>
  );
}
