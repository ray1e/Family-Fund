import Header from "../components/Header";
import ContributionCards from "../components/ContributionsCard";
import StatCard from "../components/StatCard";
import ContributionsList from "../components/ContributionsList";

function Home() {
  return (
    <div className="min-h-screen" >
      
      <main className="mx-auto w-full max-w-4xl px-6 py-8 flex flex-col gap-6">
        <Header />
        <ContributionCards />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <StatCard title="Members" value="8" />
          <StatCard title="↝ Entries" value="8" />
          <StatCard title="◎ Avg/member" value="8" />
        </div>
        <ContributionsList/>
      </main>
    </div>
  );
}

export default Home;
