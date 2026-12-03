import PageHeader from '../components/PageHeader.jsx';
import Destinations from '../components/Destinations.jsx';

export default function DestinationsPage() {
  return (
    <>
      <PageHeader title="Popular Destinations" crumbs={[{ label: 'Popular Destinations' }]} />
      <Destinations grey />
    </>
  );
}
