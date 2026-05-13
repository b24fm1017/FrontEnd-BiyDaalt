import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center p-6">
      <h1 className="text-9xl font-bold text-blue-600">404</h1>
      <h2 className="text-2xl font-semibold mt-4 mb-2">Хуудас олдсонгүй</h2>
      <p className="text-gray-500 mb-8">
        Уучлаарай, таны хайсан хуудас байхгүй эсвэл нүүсэн байна.
      </p>
      <Link to="/tasks">
        <Button variant="primary">Нүүр хуудас руу буцах</Button>
      </Link>
    </div>
  );
};

export default NotFound;