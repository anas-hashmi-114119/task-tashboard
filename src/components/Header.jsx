function Header(){
    return (
        <div className="flex flex-col items-center mb-8 pb-4 border-b border-gray-200">
            <h1 className="font-bold text-4xl text-blue-600 mb-2">
                <span className="mr-2">✓</span>
                My Todo-s
            <p className="text-gray-600 text-sm">Stay organized and get things done</p>
            </h1>
        </div>
    )
}

export default Header;