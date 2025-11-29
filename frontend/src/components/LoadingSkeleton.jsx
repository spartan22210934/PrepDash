const LoadingSkeleton = ({ type = 'card' }) => {
  if (type === 'card') {
    return (
      <div className="card animate-pulse">
        <div className="h-6 bg-dark-card rounded w-3/4 mb-4"></div>
        <div className="h-4 bg-dark-card rounded w-1/2 mb-2"></div>
        <div className="h-4 bg-dark-card rounded w-2/3"></div>
      </div>
    );
  }

  if (type === 'list') {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="card animate-pulse">
            <div className="h-5 bg-dark-card rounded w-1/4 mb-3"></div>
            <div className="h-4 bg-dark-card rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="animate-pulse">
      <div className="h-4 bg-dark-card rounded w-full mb-2"></div>
      <div className="h-4 bg-dark-card rounded w-5/6"></div>
    </div>
  );
};

export default LoadingSkeleton;

