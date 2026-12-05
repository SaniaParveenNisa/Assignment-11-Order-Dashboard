import styled from "styled-components";

export const AppShell = styled.div`
  display: flex;
  min-height: 100vh;
  background: #f8f6fc;
`;
export const Main = styled.main`
  flex: 1;
  min-width: 0;
  padding: 22px 22px 28px;
  @media (max-width: 700px) { padding: 16px 12px 24px; }
`;
export const Topbar = styled.header`
  display: flex; align-items: center; justify-content: space-between;
  gap: 18px; padding: 0 2px 18px; border-bottom: 1px solid #e8e3ee;
  margin-bottom: 22px;
  @media (max-width: 1050px) { align-items: flex-start; flex-direction: column; }
`;
export const Heading = styled.div`
  display: flex; align-items: center; gap: 15px;
  h1 { margin: 0; font-size: clamp(21px, 2.2vw, 31px); letter-spacing: -.8px; color: #30294b; }
  p { margin: 5px 0 0; color: #69647b; font-size: 14px; }
`;
export const LogoMark = styled.div`
  width: 58px; height: 58px; flex: 0 0 58px; border-radius: 15px;
  display: grid; place-items: center; color: #e94f6d;
  background: #fff0f3; font-size: 32px; font-weight: 800;
`;
export const FilterRow = styled.div`
  display: flex; flex-wrap: wrap; gap: 10px; align-items: center;
  @media (max-width: 560px) { width: 100%; display: grid; grid-template-columns: 1fr 1fr; }
`;
export const StatsGrid = styled.section`
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px; margin-bottom: 20px;
  @media (max-width: 1050px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 520px) { gap: 10px; }
`;
export const Stat = styled.div`
  min-height: 145px; border-radius: 15px; padding: 20px 19px;
  display: flex; align-items: center; gap: 14px; overflow: hidden; position: relative;
  color: ${p => p.$dark ? "#30294b" : "#fff"};
  background: ${p => p.$background};
  box-shadow: 0 5px 16px rgba(65, 39, 89, .07);
  &::after { content: ""; position: absolute; width: 190px; height: 72px; right: -20px; bottom: -34px;
    border-radius: 50%; background: rgba(255,255,255,.17); transform: rotate(-12deg); }
  @media (max-width: 520px) { padding: 13px 10px; min-height: 112px; gap: 9px; }
`;
export const StatIcon = styled.div`
  z-index: 1; flex: 0 0 60px; width: 60px; height: 60px; border-radius: 50%;
  display: grid; place-items: center; background: rgba(255,255,255,.95); color: #352b57;
  font-size: 28px;
  @media (max-width: 520px) { width: 39px; height: 39px; flex-basis: 39px; font-size: 19px; }
`;
export const StatInfo = styled.div`
  z-index: 1; min-width: 0;
  span { display: block; font-size: 14px; font-weight: 600; opacity: .94; }
  strong { display: block; font-size: clamp(19px, 2vw, 29px); line-height: 1.4; white-space: nowrap; }
  small { font-size: 12px; opacity: .9; }
  @media (max-width: 520px) { span { font-size: 11px; } small { font-size: 10px; } }
`;
export const ChartsGrid = styled.section`
  display: grid; grid-template-columns: 1.55fr 1fr; gap: 15px; margin-bottom: 20px;
  @media (max-width: 900px) { grid-template-columns: 1fr; }
`;
export const Panel = styled.section`
  background: #fff; border: 1px solid #e9e4ef; border-radius: 15px;
  padding: 19px 20px; min-width: 0; box-shadow: 0 3px 12px rgba(52,35,72,.035);
  @media (max-width: 520px) { padding: 15px 12px; }
`;
export const PanelTitle = styled.div`
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  margin-bottom: 15px;
  h2 { margin: 0; color: #57317b; font-size: 20px; letter-spacing: -.35px; }
  @media (max-width: 520px) { h2 { font-size: 17px; } }
`;
export const TitleLeft = styled.div`
  display: flex; align-items: center; gap: 12px;
`;
export const TitleIcon = styled.div`
  width: 42px; height: 42px; flex: 0 0 42px; border-radius: 50%;
  background: #75449a; color: white; display: grid; place-items: center; font-size: 20px;
`;
export const BottomGrid = styled.section`
  display: grid; grid-template-columns: 1.35fr 1fr; gap: 15px;
  @media (max-width: 1050px) { grid-template-columns: 1fr; }
`;
export const TableWrap = styled.div` width: 100%; overflow-x: auto; `;
export const OrdersTable = styled.table`
  border-collapse: collapse; width: 100%; min-width: 590px; font-size: 13px;
  th { background: #f0edf7; color: #30294b; text-align: left; padding: 10px 12px; font-weight: 700; }
  td { padding: 10px 12px; border-bottom: 1px solid #eeeaf2; color: #343047; white-space: nowrap; }
  tbody tr:hover { background: #fbf9fd; }
`;
export const StatusPill = styled.span`
  display: inline-flex; align-items: center; gap: 7px; border-radius: 20px;
  padding: 4px 9px; font-weight: 600; color: ${p => p.$color};
  background: ${p => p.$bg};
  &::before { content: ""; width: 9px; height: 9px; border-radius: 50%; background: ${p => p.$dot}; }
`;
export const Insight = styled.div`
  min-height: 270px; border-radius: 15px; padding: 27px 22px; position: relative; overflow: hidden;
  display: flex; flex-direction: column; justify-content: center;
  background: linear-gradient(120deg, #f0e3ff, #e8d7fb);
  h2 { color: #54277c; font-size: clamp(21px, 2vw, 28px); margin: 0 0 12px; max-width: 330px; }
  p { color: #4e3b68; max-width: 330px; line-height: 1.65; font-size: 14px; }
`;
export const PrimaryButton = styled.button`
  border: 0; border-radius: 30px; padding: 12px 20px; color: white; cursor: pointer;
  background: #75449a; width: fit-content; font-weight: 600; margin-top: 8px;
  &:hover { background: #5f347f; }
`;
export const SidebarShell = styled.aside`
  width: 186px; flex: 0 0 186px; min-height: 100vh; padding: 22px 9px;
  background: linear-gradient(180deg, #75488f, #62377f); color: white;
  display: flex; flex-direction: column;
  @media (max-width: 760px) { width: 68px; flex-basis: 68px; padding: 18px 7px; }
  @media (max-width: 420px) { width: 56px; flex-basis: 56px; padding: 12px 5px; }
`;
export const Brand = styled.div`
  text-align: center; font-size: 23px; font-weight: 800; margin: 12px 0 38px;
  span { display: block; font-size: 36px; margin-bottom: 3px; }
  @media (max-width: 760px) { font-size: 0; margin: 8px 0 30px; span { font-size: 28px; } }
`;
export const NavItem = styled.button`
  border: 0; cursor: pointer; width: 100%; padding: 13px 12px; margin-bottom: 8px;
  display: flex; align-items: center; gap: 13px; color: white; border-radius: 11px;
  background: ${p => p.$active ? "#f05269" : "transparent"};
  text-align: left; font-weight: 500; font-size: 14px;
  &:hover { background: ${p => p.$active ? "#f05269" : "rgba(255,255,255,.13)"}; }
  span:first-child { font-size: 20px; width: 22px; text-align: center; }
  @media (max-width: 760px) { justify-content: center; padding: 13px 4px; span:last-child { display: none; } }
`;
