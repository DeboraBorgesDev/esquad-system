import { Outlet } from "react-router-dom";
import { Suspense } from "react";
import CircularLoader from "../../components/circularLoader";
import { Root, Main, Content, LoaderContainer } from "./styles";

const HomeLayout = () => {
  return (
    <Root>
      <Main>
        <Content>
          <Suspense
            fallback={
              <LoaderContainer>
                <CircularLoader color="secondary" marginTop={100} />
              </LoaderContainer>
            }
          >
            <Outlet />
          </Suspense>
        </Content>
      </Main>
    </Root>
  );
};

export default HomeLayout;
