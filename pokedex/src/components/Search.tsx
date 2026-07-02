interface SearchProps {
    value: string;
    onChange: Function;
}

function Search({ value, onChange }: SearchProps) {
    return (
        <div className="mb-4">
            <input
                type="text"
                className="form-control"
                placeholder="Buscar pokémon por nombre..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
}

export default Search;