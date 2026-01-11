import { useQuery } from '@tanstack/react-query';
import { getJobs } from './api';

function App() {
  const { data } = useQuery({
    queryKey: ['jobs'],
    queryFn: () => getJobs(),
  });

  if (!data) return;
  console.log(data);

  return <div>Hello arbeitsagentur.de</div>;
}

export default App;
