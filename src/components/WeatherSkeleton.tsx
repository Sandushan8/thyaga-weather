import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const WeatherSkeleton = () => {
  return (
    <div className="weather-card animate-pulse">
      <Skeleton height={24} width="60%" />
      <Skeleton height={16} width="40%" className="mt-3" />
      <div className="mt-6 flex items-center justify-between">
        <Skeleton circle height={72} width={72} />
        <Skeleton height={48} width={80} />
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <Skeleton height={40} borderRadius={12} />
        <Skeleton height={40} borderRadius={12} />
      </div>
    </div>
  );
};

export default WeatherSkeleton;
