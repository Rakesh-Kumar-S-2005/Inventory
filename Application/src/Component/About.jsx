function About()
{
    return(
        <div className="flex flex-row items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 to-purple-500 text-white mx-4">
            <div className="flex-1 bg-black m-4 h-96 flex items-center justify-center">Left</div>
            <div className="flex-1 bg-white bg-opacity-20 m-4 h-96 flex items-center justify-center">Right</div>
        </div>
    )
}
export default About;