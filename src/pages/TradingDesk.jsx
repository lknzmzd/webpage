
import { Link } from "react-router-dom";
import NavBar from "../components/Navbar";
import ProjectIntro from "../components/ProjectIntro";

const tradingCover = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%22900%22%20viewBox%3D%220%200%201600%20900%22%3E%3Crect%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22%230b100d%22%2F%3E%3Cpath%20d%3D%22M0%200V900%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M100%200V900%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M200%200V900%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M300%200V900%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M400%200V900%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M500%200V900%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M600%200V900%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M700%200V900%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M800%200V900%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M900%200V900%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M1000%200V900%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M1100%200V900%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M1200%200V900%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M1300%200V900%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M1400%200V900%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M1500%200V900%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M1600%200V900%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M0%200H1600%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M0%20100H1600%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M0%20200H1600%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M0%20300H1600%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M0%20400H1600%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M0%20500H1600%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M0%20600H1600%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M0%20700H1600%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M0%20800H1600%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M0%20900H1600%22%20stroke%3D%22%23fff%22%20opacity%3D%22.07%22%2F%3E%3Cpath%20d%3D%22M100%20512.0V611.0%22%20stroke%3D%22%23ef6464%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%2291%22%20y%3D%22530.0%22%20width%3D%2218%22%20height%3D%2263.0%22%20rx%3D%222%22%20fill%3D%22%23ef6464%22%2F%3E%3Cpath%20d%3D%22M134%20539.269693098274V599.0676953415726%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22125%22%20y%3D%22557.269693098274%22%20width%3D%2218%22%20height%3D%2223.79800224329861%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M168%20553.7050256416941V651.2109443077699%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22159%22%20y%3D%22571.7050256416941%22%20width%3D%2218%22%20height%3D%2261.50591866607575%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M202%20547.7059051802012V618.7149036022853%22%20stroke%3D%22%23ef6464%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22193%22%20y%3D%22565.7059051802012%22%20width%3D%2218%22%20height%3D%2235.00899842208411%22%20rx%3D%222%22%20fill%3D%22%23ef6464%22%2F%3E%3Cpath%20d%3D%22M236%20522.0060713347161V615.1289584004583%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22227%22%20y%3D%22540.0060713347161%22%20width%3D%2218%22%20height%3D%2257.122887065742134%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M270%20485.37385300443435V566.4643886252514%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22261%22%20y%3D%22503.37385300443435%22%20width%3D%2218%22%20height%3D%2245.090535620817064%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M304%20451.03615972243335V537.1781140636574%22%20stroke%3D%22%23ef6464%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22295%22%20y%3D%22469.03615972243335%22%20width%3D%2218%22%20height%3D%2250.141954341224015%22%20rx%3D%222%22%20fill%3D%22%23ef6464%22%2F%3E%3Cpath%20d%3D%22M338%20431.28411935783174V520.6572826841785%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22329%22%20y%3D%22449.28411935783174%22%20width%3D%2218%22%20height%3D%2253.37316332634677%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M372%20432.460357902552V509.4870375629437%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22363%22%20y%3D%22450.460357902552%22%20width%3D%2218%22%20height%3D%2241.02667966039171%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M406%20452.37227107232735V547.6791561909705%22%20stroke%3D%22%23ef6464%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22397%22%20y%3D%22470.37227107232735%22%20width%3D%2218%22%20height%3D%2259.306885118643166%22%20rx%3D%222%22%20fill%3D%22%23ef6464%22%2F%3E%3Cpath%20d%3D%22M440%20481.1862393805664V547.5685895928883%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22431%22%20y%3D%22499.1862393805664%22%20width%3D%2218%22%20height%3D%2230.38235021232186%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M474%20505.43809680279344V603.9357772240301%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22465%22%20y%3D%22523.4380968027934%22%20width%3D%2218%22%20height%3D%2262.497680421236566%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M508%20513.5242539594794V568.4400419094052%22%20stroke%3D%22%23ef6464%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22499%22%20y%3D%22531.5242539594794%22%20width%3D%2218%22%20height%3D%2218.915787949925733%22%20rx%3D%222%22%20fill%3D%22%23ef6464%22%2F%3E%3Cpath%20d%3D%22M542%20500.43401785498304V599.1676867467999%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22533%22%20y%3D%22518.434017854983%22%20width%3D%2218%22%20height%3D%2262.7336688918168%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M576%20469.7931148421663V534.4047007849398%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22567%22%20y%3D%22487.7931148421663%22%20width%3D%2218%22%20height%3D%2228.611585942773516%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M610%20432.3850019316418V528.3841819745182%22%20stroke%3D%22%23ef6464%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22601%22%20y%3D%22450.3850019316418%22%20width%3D%2218%22%20height%3D%2259.99918004287649%22%20rx%3D%222%22%20fill%3D%22%23ef6464%22%2F%3E%3Cpath%20d%3D%22M644%20401.753023607546V477.18733577722173%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22635%22%20y%3D%22419.753023607546%22%20width%3D%2218%22%20height%3D%2239.434312169675685%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M678%20388.67699710324564V479.15279092197363%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22669%22%20y%3D%22406.67699710324564%22%20width%3D%2218%22%20height%3D%2254.47579381872797%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M712%20396.7768536362103V481.6105762230896%22%20stroke%3D%22%23ef6464%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22703%22%20y%3D%22414.7768536362103%22%20width%3D%2218%22%20height%3D%2248.8337225868793%22%20rx%3D%222%22%20fill%3D%22%23ef6464%22%2F%3E%3Cpath%20d%3D%22M746%20421.0363131612525V503.5665961920706%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22737%22%20y%3D%22439.0363131612525%22%20width%3D%2218%22%20height%3D%2246.5302830308181%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M780%20449.8486859149853V542.0343482802925%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22771%22%20y%3D%22467.8486859149853%22%20width%3D%2218%22%20height%3D%2256.18566236530724%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M814%20469.750456591761V542.4407149089839%22%20stroke%3D%22%23ef6464%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22805%22%20y%3D%22487.750456591761%22%20width%3D%2218%22%20height%3D%2236.690258317222856%22%20rx%3D%222%22%20fill%3D%22%23ef6464%22%2F%3E%3Cpath%20d%3D%22M848%20470.9121421422799V567.9140782698577%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22839%22%20y%3D%22488.9121421422799%22%20width%3D%2218%22%20height%3D%2261.00193612757777%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M882%20451.14707346486944V512.7562063539197%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22873%22%20y%3D%22469.14707346486944%22%20width%3D%2218%22%20height%3D%2225.609132889050187%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M916%20416.80318991957097V515.765915805383%22%20stroke%3D%22%23ef6464%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22907%22%20y%3D%22434.80318991957097%22%20width%3D%2218%22%20height%3D%2262.962725885812034%22%20rx%3D%222%22%20fill%3D%22%23ef6464%22%2F%3E%3Cpath%20d%3D%22M950%20380.1741439654583V438.15141043421954%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22941%22%20y%3D%22398.1741439654583%22%20width%3D%2218%22%20height%3D%2221.97726646876125%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M984%20354.4855513378128V452.4233794499327%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22975%22%20y%3D%22372.4855513378128%22%20width%3D%2218%22%20height%3D%2261.9378281121199%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M1018%20348.50115640294706V417.8007173588078%22%20stroke%3D%22%23ef6464%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%221009%22%20y%3D%22366.50115640294706%22%20width%3D%2218%22%20height%3D%2233.299560955860734%22%20rx%3D%222%22%20fill%3D%22%23ef6464%22%2F%3E%3Cpath%20d%3D%22M1052%20362.9486932348732V456.94399295839014%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%221043%22%20y%3D%22380.9486932348732%22%20width%3D%2218%22%20height%3D%2257.99529972351696%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M1086%20390.2230920792256V469.82900136923524%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%221077%22%20y%3D%22408.2230920792256%22%20width%3D%2218%22%20height%3D%2243.605909290009656%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M1120%20417.48807322541927V504.8850120820395%22%20stroke%3D%22%23ef6464%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%221111%22%20y%3D%22435.48807322541927%22%20width%3D%2218%22%20height%3D%2251.39693885662022%22%20rx%3D%222%22%20fill%3D%22%23ef6464%22%2F%3E%3Cpath%20d%3D%22M1154%20431.9111978053396V520.1231304913488%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%221145%22%20y%3D%22449.9111978053396%22%20width%3D%2218%22%20height%3D%2252.21193268600922%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M1188%20425.89735217201655V504.478252697034%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%221179%22%20y%3D%22443.89735217201655%22%20width%3D%2218%22%20height%3D%2242.580900525017455%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M1222%20400.1862813485812V494.7324414295395%22%20stroke%3D%22%23ef6464%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%221213%22%20y%3D%22418.1862813485812%22%20width%3D%2218%22%20height%3D%2258.546160080958295%22%20rx%3D%222%22%20fill%3D%22%23ef6464%22%2F%3E%3Cpath%20d%3D%22M1256%20363.55089703794783V431.68349858045246%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%221247%22%20y%3D%22381.55089703794783%22%20width%3D%2218%22%20height%3D%2232.13260154250461%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M1290%20329.21939996256856V427.4073758411751%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%221281%22%20y%3D%22347.21939996256856%22%20width%3D%2218%22%20height%3D%2262.18797587860655%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M1324%20309.4803909777262V366.22623770818706%22%20stroke%3D%22%23ef6464%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%221315%22%20y%3D%22327.4803909777262%22%20width%3D%2218%22%20height%3D%2220.74584673046087%22%20rx%3D%222%22%20fill%3D%22%23ef6464%22%2F%3E%3Cpath%20d%3D%22M1358%20310.6711814564233V409.5667318018283%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%221349%22%20y%3D%22328.6711814564233%22%20width%3D%2218%22%20height%3D%2262.89555034540501%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M1392%20330.593232364192V393.416474594477%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%221383%22%20y%3D%22348.593232364192%22%20width%3D%2218%22%20height%3D%2226.823242230285025%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M1426%20359.4087897163955V456.03068769538453%22%20stroke%3D%22%23ef6464%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%221417%22%20y%3D%22377.4087897163955%22%20width%3D%2218%22%20height%3D%2260.621897978989%22%20rx%3D%222%22%20fill%3D%22%23ef6464%22%2F%3E%3Cpath%20d%3D%22M1460%20383.6530394249393V457.4594754372612%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%221451%22%20y%3D%22401.6530394249393%22%20width%3D%2218%22%20height%3D%2237.80643601232183%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Cpath%20d%3D%22M1494%20391.7254947824469V483.24349229782723%22%20stroke%3D%22%23a3d977%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%221485%22%20y%3D%22409.7254947824469%22%20width%3D%2218%22%20height%3D%2255.51799751538034%22%20rx%3D%222%22%20fill%3D%22%23a3d977%22%2F%3E%3Ctext%20x%3D%22800%22%20y%3D%22790%22%20text-anchor%3D%22middle%22%20fill%3D%22%23a0aaa2%22%20font-family%3D%22sans-serif%22%20font-size%3D%2224%22%20letter-spacing%3D%224%22%3EILLUSTRATIVE%20DATA%20%E2%80%94%20NOT%20ACTUAL%20TRADING%20PERFORMANCE%3C%2Ftext%3E%3C%2Fsvg%3E";

const capabilities = [
  {
    id: "01",
    title: "Market Data Infrastructure",
    description:
      "Research workflows for collecting, organizing and processing financial market data.",
  },
  {
    id: "02",
    title: "Quantitative Research",
    description:
      "Systematic investigation of market behavior, statistical relationships and algorithmic trading hypotheses.",
  },
  {
    id: "03",
    title: "Strategy Development",
    description:
      "Modular research environments for developing, evaluating and comparing trading strategies.",
  },
  {
    id: "04",
    title: "Backtesting",
    description:
      "Historical simulation workflows designed to evaluate strategy behavior under defined assumptions and market conditions.",
  },
  {
    id: "05",
    title: "Risk Management",
    description:
      "Research into exposure limits, position sizing, drawdown controls and execution safeguards.",
  },
  {
    id: "06",
    title: "Forward Testing",
    description:
      "Evaluation of strategy behavior using subsequent market observations and simulated trading environments.",
  },
  {
    id: "07",
    title: "Execution Infrastructure",
    description:
      "Development of modular execution interfaces with separation between research, simulation and live environments.",
  },
  {
    id: "08",
    title: "Independent Auditing",
    description:
      "Verification workflows focused on reproducibility, execution records, system behavior and research integrity.",
  },
  {
    id: "09",
    title: "System Reliability",
    description:
      "Engineering work focused on error handling, recovery mechanisms, logging and operational consistency.",
  },
];

const architecture = [
  {
    title: "Market Data Layer",
    description:
      "Financial data collection, normalization and preparation.",
  },
  {
    title: "Research Engine",
    description:
      "Strategy hypotheses, analytical models and signal research.",
  },
  {
    title: "Risk & Validation",
    description:
      "Risk constraints, validation rules and research safeguards.",
  },
  {
    title: "Execution Layer",
    description:
      "Controlled simulation and execution interface research.",
  },
  {
    title: "Audit & Reporting",
    description:
      "Research records, verification and performance analysis.",
  },
];

const principles = [
  {
    title: "Research Before Execution",
    description:
      "Strategies must be investigated and validated before consideration for live deployment.",
  },
  {
    title: "Risk Before Return",
    description:
      "Risk exposure and system failure scenarios are fundamental engineering considerations.",
  },
  {
    title: "Evidence Before Claims",
    description:
      "Historical simulations alone are not sufficient evidence of future profitability.",
  },
  {
    title: "Independent Verification",
    description:
      "Research results and system behavior should be reproducible and independently reviewable.",
  },
];

const development = [
  {
    phase: "01",
    title: "Foundation",
    description:
      "Trading automation experiments, market connectivity and initial software infrastructure.",
  },
  {
    phase: "02",
    title: "Research Infrastructure",
    description:
      "Modular strategy research, historical testing and structured data workflows.",
  },
  {
    phase: "03",
    title: "Risk & Execution Engineering",
    description:
      "Development of risk controls, execution boundaries and system reliability mechanisms.",
  },
  {
    phase: "04",
    title: "Forward Auditing",
    description:
      "Forward-testing infrastructure, reproducibility checks and independent verification workflows.",
  },
];

const objectives = [
  "Improve research reproducibility.",
  "Strengthen data quality and validation.",
  "Expand forward-testing capabilities.",
  "Evaluate execution reliability.",
  "Improve risk management infrastructure.",
  "Maintain strict research and deployment boundaries.",
];

const SectionHeading = ({ label, title }) => (
  <div className="mb-8">
    <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
      {label}
    </p>

    <h2 className="mt-4 text-4xl font-bold">
      {title}
    </h2>
  </div>
);

const ResearchVisual = () => {
  const candles = Array.from({ length: 42 }, (_, index) => {
    const x = 25 + index * 23;
    const y =
      230 -
      index * 2.8 +
      Math.sin(index * 0.65) * 35;

    const height =
      12 + Math.abs(Math.cos(index * 1.7)) * 30;

    return {
      x,
      y,
      height,
      color: index % 3 === 0 ? "#ef6464" : "#a3d977",
    };
  });

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b100d] p-5 md:p-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#d4ff00]">
            LKNZMZD / Research Environment
          </p>

          <h3 className="mt-3 text-xl font-semibold md:text-2xl">
            Quantitative Market Research
          </h3>
        </div>

        <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/50">
          Illustrative Data
        </span>
      </div>

      <svg
        viewBox="0 0 1000 340"
        className="w-full"
        role="img"
        aria-label="Illustrative candlestick chart, not actual market or trading performance data"
      >
        {Array.from({ length: 7 }, (_, index) => (
          <line
            key={`horizontal-${index}`}
            x1="0"
            x2="1000"
            y1={index * 50 + 10}
            y2={index * 50 + 10}
            stroke="#ffffff"
            strokeOpacity="0.07"
          />
        ))}

        {Array.from({ length: 11 }, (_, index) => (
          <line
            key={`vertical-${index}`}
            x1={index * 100}
            x2={index * 100}
            y1="0"
            y2="340"
            stroke="#ffffff"
            strokeOpacity="0.07"
          />
        ))}

        {candles.map((candle, index) => (
          <g key={index}>
            <line
              x1={candle.x}
              x2={candle.x}
              y1={candle.y - 12}
              y2={candle.y + candle.height + 12}
              stroke={candle.color}
              strokeWidth="1.5"
            />

            <rect
              x={candle.x - 6}
              y={candle.y}
              width="12"
              height={candle.height}
              fill={candle.color}
              rx="1"
            />
          </g>
        ))}
      </svg>

      <div className="mt-5 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-5 text-xs uppercase tracking-wider text-white/40">
        <span>Conceptual visualization</span>
        <span>Not actual trading performance</span>
      </div>
    </div>
  );
};

const TradingDesk = () => {
  return (
    <main className="min-h-screen bg-black text-white">
      <NavBar />

      <ProjectIntro
        category="Quantitative Finance / Software Engineering"
        title="Trading Desk"
        subtitle="Quantitative Research & Algorithmic Trading Infrastructure"
        description="LKNZMZD Trading Desk is an independent engineering and research project exploring systematic trading, quantitative analysis, market data infrastructure, risk management and algorithmic execution."
        image={tradingCover}
        status="Research & Development"
        imagePosition="center"
      />

      <div className="mx-auto max-w-6xl px-6 pb-16 pt-8 md:px-12">
        <section className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            ["Language", "Python"],
            ["Category", "Quantitative Finance"],
            ["Access", "Private Project"],
            ["Type", "Algorithmic Systems"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">{label}</p>
              <p className="mt-3 text-sm font-medium text-white">{value}</p>
            </div>
          ))}
        </section>

        {/* Research visualization */}

        <section className="mt-20">
          <ResearchVisual />
        </section>

        {/* System summary */}

        <section className="mt-20 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            ["01", "Quantitative Research"],
            ["02", "Risk Engineering"],
            ["03", "Execution Research"],
            ["04", "Independent Validation"],
          ].map(([number, label]) => (
            <div
              key={number}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-7"
            >
              <p className="text-3xl font-bold md:text-5xl">
                {number}
              </p>

              <p className="mt-4 text-xs uppercase tracking-widest text-white/50">
                {label}
              </p>
            </div>
          ))}
        </section>

        {/* Project overview */}
        <div className="mt-20"><SectionHeading label="01 / Project Overview" title="Research-driven engineering." /></div>

        <section className="mt-20 grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-white/10 bg-white/5 p-7">
            <p className="text-xs uppercase tracking-widest text-[#d4ff00]">
              The Problem
            </p>

            <h2 className="mt-4 text-3xl font-bold">
              Beyond Simple Trading Bots.
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/60">
              Automated trading requires more than signal
              generation. Data quality, market uncertainty,
              transaction costs, execution reliability,
              overfitting and risk exposure can all affect
              the validity of a trading system.
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/5 p-7">
            <p className="text-xs uppercase tracking-widest text-[#d4ff00]">
              The Approach
            </p>

            <h2 className="mt-4 text-3xl font-bold">
              Research-Driven Engineering.
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/60">
              The project explores a modular architecture
              that separates market data, strategy research,
              risk management, execution and independent
              verification into distinct engineering
              responsibilities.
            </p>
          </article>
        </section>

        {/* Engineering capabilities */}

        <section className="mt-20">
          <SectionHeading
            label="02 / Research & Engineering Scope"
            title="Beyond Automation."
          />

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {capabilities.map((feature) => (
              <article
                key={feature.id}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-[#d4ff00]/30"
              >
                <p className="text-xs tracking-widest text-[#d4ff00]">
                  MODULE / {feature.id}
                </p>

                <h3 className="mt-5 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/55">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Architecture */}

        <section className="mt-20">
          <SectionHeading
            label="03 / Conceptual Architecture"
            title="System Layers."
          />

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {architecture.map((layer, index) => (
              <article
                key={layer.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <p className="text-3xl font-bold text-white/25">
                  0{index + 1}
                </p>

                <h3 className="mt-5 text-lg font-semibold">
                  {layer.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/55">
                  {layer.description}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-5 text-xs leading-6 text-white/40">
            Simplified conceptual architecture. Proprietary
            implementation details are intentionally excluded.
          </p>
        </section>

        {/* Research principles */}

        <section className="mt-20">
          <SectionHeading
            label="04 / Engineering Philosophy"
            title="Research Principles."
          />

          <div className="grid gap-4 md:grid-cols-2">
            {principles.map((principle, index) => (
              <article
                key={principle.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-7"
              >
                <p className="text-sm font-bold text-[#d4ff00]">
                  0{index + 1}
                </p>

                <h3 className="mt-4 text-2xl font-bold">
                  {principle.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/60">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Development evolution */}

        <section className="mt-20">
          <SectionHeading
            label="05 / Development Evolution"
            title="Continuous Research."
          />

          <div className="space-y-4">
            {development.map((stage) => (
              <article
                key={stage.phase}
                className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:flex-row md:items-center"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <span className="text-xl font-bold text-[#d4ff00]">
                    {stage.phase}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-semibold">
                    {stage.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/60">
                    {stage.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Future objectives */}

        <section className="mt-20">
          <SectionHeading
            label="06 / Research Roadmap"
            title="Future Objectives."
          />

          <div className="grid gap-4 md:grid-cols-2">
            {objectives.map((objective) => (
              <div
                key={objective}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-5"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#d4ff00]" />

                <p className="text-sm text-white/70">
                  {objective}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Privacy and research boundaries */}

        <section className="mt-20 rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:p-12">
          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            07 / Research Boundaries
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            Private by Design.
          </h2>

          <p className="mt-6 max-w-3xl text-sm leading-8 text-white/65 md:text-base">
            LKNZMZD Trading Desk is a private research
            and software engineering project. Proprietary
            strategies, source code, account information,
            credentials and internal execution logic are
            intentionally excluded from this public showcase.
          </p>

          <p className="mt-5 max-w-3xl text-sm leading-8 text-white/65 md:text-base">
            The project remains under research and
            development. No claims of verified profitability,
            production readiness or future investment
            performance are made.
          </p>

          <p className="mt-5 max-w-3xl text-sm leading-8 text-white/65 md:text-base">
            This page documents an engineering project.
            It does not provide investment recommendations,
            trading signals or financial services.
          </p>
        </section>

        {/* Footer */}

        <section className="mt-20 border-t border-white/10 pt-10">
          <p className="text-xs uppercase tracking-[0.3em] text-white/40">
            Independent Research Project
          </p>

          <h2 className="mt-4 text-3xl font-bold">
            Designed & Developed by LKNZMZD.
          </h2>

          <Link
            to="/projects"
            className="mt-8 inline-flex rounded-full border border-white/20 px-6 py-3 text-sm transition hover:bg-white hover:text-black"
          >
            ← Back to Projects
          </Link>
        </section>

      </div>
    </main>
  );
};

export default TradingDesk;
