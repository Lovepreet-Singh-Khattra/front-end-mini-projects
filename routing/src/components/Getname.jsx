function Getname({ data, setData }) {
    function handleChange(e) {
        setData(e.target.value);
    }

    return (
        <div className="getname">
            <h1>Getname Component</h1>

            <input
                type="text"
                value={data}
                onChange={handleChange}
            />

            <h1>Data is {data}</h1>
        </div>
    );
}

export default Getname;