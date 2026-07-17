function StatCard ({title, value}) {
    return(
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between min-h-28">
            <p className="text-xs font-semibold text-gray-500 " >
                {title}
            </p>
            <p className="text-2xl font-bold mt-2"> 
                {value}
            </p>
        </div>
    )
}

export default StatCard;