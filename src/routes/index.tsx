
import { useRoutes } from 'react-router-dom';
import { commonRoutes } from './commomRoutes';


const Routes = () => {


  const routes = [...commonRoutes];

  const element = useRoutes(routes);


  return <>{element}</>;
};

export default Routes;