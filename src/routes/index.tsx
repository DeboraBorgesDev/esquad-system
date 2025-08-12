
import { useRoutes } from 'react-router-dom';
import { commonRoutes } from './commomRoutes';
import { privateRoutes } from './privateRoutes';


const Routes = () => {


  const routes = [...privateRoutes, ...commonRoutes];

  console.log(routes)

  const element = useRoutes(routes);


  return <>{element}</>;
};

export default Routes;