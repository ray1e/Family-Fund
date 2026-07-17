function ContributionsList({ initials }) {
  return (
    <div>
      <div className="bg-card-bg mb-5 flex min-h-10 items-center justify-center rounded-2xl text-center">
        <p className="text-white">Leaderboard</p>
      </div>

      {/*name card */}
      <div className="text-card-bg flex flex-row rounded-2xl bg-white min-h-25 justify-start gap-12 p-4 items-center w-full ">
        <span className="text-2xl" > 🏆</span>
        <div className="bg-card-bg rounded-2xl h-12 w-12 text-white items-center justify-center flex">
            JA
        </div>
        <div className="flex flex-col">
            <p className="text-black font-semibold">
                James(dad)
            </p>
        </div>
        <div></div>
      </div>
    </div>
  );
}

export default ContributionsList;
