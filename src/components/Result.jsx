function Result({ loading, result }) {
  if (loading) {
    return <p>Loading...</p>;
  }

  return result && <p>You typed: {result}</p>;
}

export default Result;
