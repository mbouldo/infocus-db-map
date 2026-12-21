const datasetsObj = [
    {
        name: "Balanced Tracts (White, Black, Hispanic, Asian ICE within +/-0.25)",
        id: "balanced_tracts",
        data:`GEOID	County	State	measure	value
36005000100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005000200	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005000400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005001600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005001901	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005001902	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005002001	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005002002	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005002300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005002400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005002500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005002701	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005002702	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005002800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005003100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005003300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005003500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005003700	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005003800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005003900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005004001	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005004100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005004200	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005004300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005004400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005004600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005004800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005005001	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005005002	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005005100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005005200	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005005300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005005400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005005600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005005902	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005006000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005006100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005006200	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005006301	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005006400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005006500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005006700	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005006800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005006900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005007000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005007100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005007200	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005007300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005007400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005007500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005007600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005007700	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005007800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005007900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005008300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005008400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005008500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005008600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005008700	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005008900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005009000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005009200	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005009301	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005009302	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005009600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005009800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005011502	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005011701	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005011800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005011900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005012101	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005012102	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005012300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005012500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005012701	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005012901	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005013000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005013100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005013200	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005013300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005013500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005013800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005014100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005014300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005014400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005014500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005014701	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005014702	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005014900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005015100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005015200	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005015300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005015500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005015700	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005015800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005015900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005016000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005016100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005016200	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005016400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	1
36005016500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005016600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005016700	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005016900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005017300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005017500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005017701	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005017702	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005017901	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005017902	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005018101	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005018102	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005018301	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005018302	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005018400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005018501	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005018502	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005018900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005019300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005019400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005019500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005019700	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005019900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005020000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005020100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005020200	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005020400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005020501	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005020502	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005020601	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005020900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005021001	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005021002	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005021100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005021200	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005021301	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005021302	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005021501	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005021502	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005021601	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005021602	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005021700	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005021800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005021900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005022000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005022101	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005022102	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005022200	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005022300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005022401	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005022403	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005022404	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005022500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005022701	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005022702	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005022703	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005022800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005022901	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005022902	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005023000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005023100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005023200	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005023301	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005023302	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005023501	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005023502	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005023600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005023702	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005023703	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005023704	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005023800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005023900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005024000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005024100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005024300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005024400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005024501	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005024502	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005024600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005024700	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005024800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005025000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005025100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005025200	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	1
36005025300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005025400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005025500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005025600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005025700	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005026100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005026300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005026400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005026500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005026601	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005026602	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005026701	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005026702	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005026900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005027300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005027401	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005027402	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005027600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005027700	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005027900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005028100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005028300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005028400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005028500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005028600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005028700	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005028800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005028900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005029301	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005029302	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005029500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005029600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	1
36005029700	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005030000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005030100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005030201	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005030202	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005030701	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005030900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005031000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	1
36005031200	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005031400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005031600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005031800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	1
36005031900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005032300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005032400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005032600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	1
36005032800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005033000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005033201	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005033202	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005033400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005033500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005033601	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005033602	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005033700	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005033801	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005033802	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005034000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005034200	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005034300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005034400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005034500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005034800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005035000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005035100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005035600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005035800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005035900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005036000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005036100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005036300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005036400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005036501	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005036502	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005036700	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005036800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005036901	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005036902	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005037000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005037100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005037200	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005037300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005037400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005037504	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005037600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005037800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005037900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005038000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005038100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005038200	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005038301	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005038303	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005038304	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005038500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005038600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005038700	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005038800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005038900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005039000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005039100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005039200	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005039300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005039400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005039500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005039600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005039700	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005039800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005039901	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005039902	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005040100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005040302	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005040303	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005040304	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005040400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005040501	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005040502	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005040600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005040701	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005040702	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005040800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005040900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005041100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005041300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005041400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005041500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005041800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005041900	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005042000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005042100	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005042200	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005042300	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005042400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005042500	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005042600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005042800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005042901	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005042902	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005043000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005043101	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005043102	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005043400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005043501	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005043600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005044200	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005044400	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005044800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005044901	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005044902	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005045101	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005045102	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005045600	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005045800	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005046000	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005046203	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005046204	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005046205	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005046206	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005046207	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005046208	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005046209	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005048401	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36005051601	Bronx County	New York	Balanced tract (1 = yes, 0 = no)	0
36047000100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047000200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047000301	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047000501	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047000502	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047000700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047000900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047001100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047001300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047001501	Kings County	New York	Balanced tract (1 = yes, 0 = no)	1
36047001502	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047001801	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047001803	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047002000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047002100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047002200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047002300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047002901	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047003000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047003101	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047003300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047003400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047003500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047003600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047003700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047003800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047003900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047004100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047004300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047004400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047004500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047004600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047004700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047004900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047005000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047005100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047005201	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047005202	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047005301	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047005302	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047005303	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047005400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047005601	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047005602	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047005800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047005900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047006000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047006200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047006300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047006400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047006500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047006600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047006700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047006800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047006901	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047006902	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047007000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047007100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	1
36047007200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047007400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047007500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047007600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047007700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047007800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047008000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047008200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047008400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047008500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047008800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047009001	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047009002	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047009201	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047009202	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047009401	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047009402	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047009600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047009800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047010000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047010100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047010200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047010401	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047010402	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047010601	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047010602	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047010801	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047010802	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047011000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047011200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047011400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	1
36047011600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047011700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047011800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047011901	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047012000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047012100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047012200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047012600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047012700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047012801	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047012901	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047012902	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047013000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047013100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047013200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047013300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047013400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047013500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047013600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047013700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047013800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047013900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047014000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047014101	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047014102	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047014200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047014300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047014500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047014700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047014800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047014901	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047014902	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047015000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047015100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047015200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047015300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047015500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047015700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047015900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047016000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047016100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047016200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047016300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047016400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047016500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047016600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047016700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047016800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047016900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047017000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047017100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047017200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047017400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047017600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047017800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047017900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047018000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047018100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047018200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047018300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047018400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047018501	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047018600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047018700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047018800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047019000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047019100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047019200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047019300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047019400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047019500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047019600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047019700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047019800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047019900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047020000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047020100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047020200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047020300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047020400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047020500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047020600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047020700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047020800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047021000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047021100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047021200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047021300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047021400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047021500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047021600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047021700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047021800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047021900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047022000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047022100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047022200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047022400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047022600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047022700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047022800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047022900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047023000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047023100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047023200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047023300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047023400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047023500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047023600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047023800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047024000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047024100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047024200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047024300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047024400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047024500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047024600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047024700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047024800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047024900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047025000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047025100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047025200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047025300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047025400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047025500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047025600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047025700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047025800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047025901	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047025902	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047026000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047026100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	1
36047026200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047026300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047026400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047026500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047026600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047026700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047026800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047026900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047027000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047027100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047027200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047027300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047027400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047027500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047027600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047027700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047027800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047027900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047028000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047028100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047028200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047028300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047028400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047028501	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047028502	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047028600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047028700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047028800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047028900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047029000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047029100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047029200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047029300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047029400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	1
36047029500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047029600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047029700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047029800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047029900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047030000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047030100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047030200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047030300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047030400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047030500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047030600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047030700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047030800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047030900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047031100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047031300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047031401	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047031500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047031701	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047031702	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047031900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047032100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047032300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047032500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047032600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047032700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047032800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	1
36047032900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047033000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047033100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047033300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047033500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047033600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047033701	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047033702	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047033900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047034000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047034100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047034200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047034300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047034500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047034700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047034800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047034901	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047034902	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047035000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047035101	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047035102	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047035200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047035301	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047035302	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047035400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047035500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047035601	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047035602	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047035701	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047035900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047036001	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047036002	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047036100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047036200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047036300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047036400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047036501	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047036502	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047036600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047036700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047036900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047037000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047037100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047037300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047037401	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047037402	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047037500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047037700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047037900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047038100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047038200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047038300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047038500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047038600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047038700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047038800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047038900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047039000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047039100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047039200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047039300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047039400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047039500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047039600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047039700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047039800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047039900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047040000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047040100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047040200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047040300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047040400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047040500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047040600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047040800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047040900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047041000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047041100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047041200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047041300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047041401	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047041402	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047041500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047041600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047041700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047041800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047041900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047042000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047042100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047042200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047042300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047042400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047042500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047042600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047042700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047042800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047042900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047043000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047043100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047043200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047043300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047043400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047043500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047043600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047043700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047043800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047043900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047044000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047044100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047044200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047044300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047044400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047044500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047044600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047044700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047044800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047044901	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047045000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047045200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047045300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047045400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047045600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047045800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047046000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047046201	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047046202	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047046400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047046800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047047000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047047200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047047400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047047600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047047700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047047800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047048000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047048100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047048200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047048400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047048500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047048600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047048800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047048900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047049000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047049100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	1
36047049200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	1
36047049301	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047049302	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047049400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047049500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047049600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047049700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047049800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047049900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047050001	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047050002	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047050100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047050202	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047050300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047050401	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047050402	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047050500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047050600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	1
36047050700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047050801	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047050803	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047050804	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047050900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047051001	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047051002	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047051100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047051200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047051300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047051400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047051500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047051601	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047051602	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047051700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047051800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047051900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047052000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047052300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047052500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047052600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047052700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047052800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047052900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047053000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047053101	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047053102	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047053200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047053300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047053400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047053500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047053700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047053800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047053900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047054200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047054400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047054500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047054600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047054700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047054800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047054900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047055000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047055100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047055200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047055300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047055400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047055500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047055600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047055700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047055800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047056000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047056100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047056200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047056301	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047056302	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047056400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047056500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047056600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047056800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047056900	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047057000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047057100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047057200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047057300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047057400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047057500	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047057600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047057800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047057901	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047058000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047058200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047058400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047058600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047058800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047058901	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047059000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047059100	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047059200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047059300	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047059402	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047059403	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047059404	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047059600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047059800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047060000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047060600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047060800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047061002	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047061003	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047061004	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047061200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047061600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047062000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047062200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047062600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047062800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047063200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047063600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047063800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047064000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047064200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047064400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047064600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047064800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047065000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047065200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047065400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047065600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047065800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047066000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047066200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047067000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047067200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047067400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047067600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047067800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047068000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047068200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047068600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047068800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047069000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047069200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047069601	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047069602	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047069800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047070000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047070201	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047070202	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047070601	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047072000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047072200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047072400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047072600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047072800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047073000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047073200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047073400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047073600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047073800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047074000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047074200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047074400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047074600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047074800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047075000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047075200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047075400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047075600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047075800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047076000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047076200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	1
36047076400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047076600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047076800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047077000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047077200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047077400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047077600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047078000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047078200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047078400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047078601	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047078602	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047078801	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047078802	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047079001	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047079002	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047079201	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047079202	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047079400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047079601	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047079602	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047079801	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047079802	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047080000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047080200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047080400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047080600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047080800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047081000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047081400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047081600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047081800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047082000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047082200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047082400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047082600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047082800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047083000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047083200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047083400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047083600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047083800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047084000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047084600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047084800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047085000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047085400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047085600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047085800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047086000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047086200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047086400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047086600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047086800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047087000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047087200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047087401	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047087600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047087800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047088001	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047088002	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047088200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047088400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047088600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047088800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047089000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047089200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047089400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047089600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047089800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047090000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047090200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047090600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047090800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047091000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047091200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047091600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047091800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047092000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047092200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047092400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047092800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047093000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047093200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047093400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047093600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047093800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047094401	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047094402	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047094600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047095000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047095400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047095600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047095800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047096200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047096400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047096600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047096800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047097000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047097400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047098200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047098400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047098600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047098800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047099000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047099200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047099400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047099600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047099800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047100400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047100600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047100800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047101000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047101200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047101400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047101600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047101800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047102000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047102200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047102400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047102600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047102801	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047103401	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047105801	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047105804	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047107001	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047107800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047109800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047110400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047110600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047111000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047111600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047111800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047112000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047112200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047112400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047112600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047112800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047113000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047113200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047113400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047114201	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047114202	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047114400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047114600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047115000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047115200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047115600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047115800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047116000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047116200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047116400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047116600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047116800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047117000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047117201	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047117202	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047117400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047117601	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047117602	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047117800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047118201	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047118202	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047118400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047118600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047118800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047119000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047119200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047119400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047119600	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047119800	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047120000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047120200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	1
36047120801	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047120802	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047120803	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047121000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047121400	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047122000	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047123700	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047150200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36047152200	Kings County	New York	Balanced tract (1 = yes, 0 = no)	0
36061000201	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061000202	New York County	New York	Balanced tract (1 = yes, 0 = no)	1
36061000600	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061000700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061000800	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061000900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061001001	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061001002	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061001200	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061001300	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061001401	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061001402	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061001501	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061001502	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061001600	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061001800	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061002000	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061002100	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061002201	New York County	New York	Balanced tract (1 = yes, 0 = no)	1
36061002202	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061002400	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061002500	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061002601	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061002602	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061002700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061002800	New York County	New York	Balanced tract (1 = yes, 0 = no)	1
36061002901	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061002902	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061003001	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061003002	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061003100	New York County	New York	Balanced tract (1 = yes, 0 = no)	1
36061003200	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061003300	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061003400	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061003601	New York County	New York	Balanced tract (1 = yes, 0 = no)	1
36061003602	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061003700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061003800	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061003900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061004001	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061004002	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061004100	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061004200	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061004300	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061004400	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061004500	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061004700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061004800	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061004900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061005000	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061005200	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061005400	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061005501	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061005502	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061005600	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061005700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061005800	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061005900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061006000	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061006100	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061006200	New York County	New York	Balanced tract (1 = yes, 0 = no)	1
36061006300	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061006400	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061006500	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061006600	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061006700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061006800	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061006900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061007001	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061007002	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061007100	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061007200	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061007300	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061007400	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061007500	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061007600	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061007700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061007800	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061007900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061008000	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061008100	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061008200	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061008300	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061008400	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061008601	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061008603	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061008700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061008800	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061008900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061009000	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061009100	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061009200	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061009300	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061009400	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061009500	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061009600	New York County	New York	Balanced tract (1 = yes, 0 = no)	1
36061009700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061009800	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061009901	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061009902	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061009903	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061010000	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061010100	New York County	New York	Balanced tract (1 = yes, 0 = no)	1
36061010200	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061010300	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061010400	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061010601	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061010602	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061010801	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061010802	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061010803	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061010900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061011000	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061011100	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061011201	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061011202	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061011203	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061011300	New York County	New York	Balanced tract (1 = yes, 0 = no)	1
36061011401	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061011402	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061011500	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061011600	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061011700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061011800	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061011900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061012000	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061012101	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061012102	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061012200	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061012400	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061012500	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061012601	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061012602	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061012700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061012800	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061012901	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061012902	New York County	New York	Balanced tract (1 = yes, 0 = no)	1
36061013000	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061013100	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061013201	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061013202	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061013203	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061013300	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061013400	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061013501	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061013502	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061013601	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061013602	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061013603	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061013604	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061013700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061013800	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061013900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061014000	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061014200	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061014401	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061014402	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061014500	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061014601	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061014602	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061014700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061014801	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061014802	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061014900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061015001	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061015002	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061015101	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061015102	New York County	New York	Balanced tract (1 = yes, 0 = no)	1
36061015200	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061015301	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061015302	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061015401	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061015402	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061015403	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061015501	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061015502	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061015601	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061015602	New York County	New York	Balanced tract (1 = yes, 0 = no)	1
36061015700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061015801	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061015802	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061015900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061016001	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061016002	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061016100	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061016200	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061016300	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061016400	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061016500	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061016600	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061016700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061016800	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061016900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061017000	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061017100	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061017200	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061017300	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061017401	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061017402	New York County	New York	Balanced tract (1 = yes, 0 = no)	1
36061017500	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061017700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061017800	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061017900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061018000	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061018100	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061018200	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061018300	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061018400	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061018500	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061018600	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061018700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061018800	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061018900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061019000	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061019100	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061019200	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061019300	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061019400	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061019500	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061019600	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061019701	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061019702	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061019800	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061019900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061020000	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061020101	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061020102	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061020300	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061020500	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061020600	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061020701	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061020800	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061020901	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061021000	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061021100	New York County	New York	Balanced tract (1 = yes, 0 = no)	1
36061021200	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061021303	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061021400	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061021500	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061021600	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061021703	New York County	New York	Balanced tract (1 = yes, 0 = no)	1
36061021800	New York County	New York	Balanced tract (1 = yes, 0 = no)	1
36061021900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061022000	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061022102	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061022200	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061022301	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061022302	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061022400	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061022500	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061022600	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061022700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061022800	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061022900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061023000	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061023100	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061023200	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061023300	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061023400	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061023501	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061023502	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061023600	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061023700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061023802	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061023803	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061023804	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061023900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061024000	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061024100	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061024200	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061024301	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061024302	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061024500	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061024700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061024900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061025100	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061025300	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061025500	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061025700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061025900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061026100	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061026300	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061026500	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061026700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061026900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061027100	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061027300	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061027500	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061027700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061027900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061028100	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061028300	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061028500	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061028700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061029100	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061029300	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061029500	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061029700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061029900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061030300	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061030700	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061030900	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061031703	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36061031704	New York County	New York	Balanced tract (1 = yes, 0 = no)	0
36081000101	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081000102	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081000103	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081000104	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081000200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081000400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081000600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081000701	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081000702	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081000800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081001000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081001200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081001400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081001600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081001800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081001901	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081001902	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081001903	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081002000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081002200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081002400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081002500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081002600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081002800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081003000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081003100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081003200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081003301	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081003302	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081003400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081003600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081003800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081003900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081004001	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081004002	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081004200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081004300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081004401	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081004500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081004700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081005100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081005200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081005300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081005400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081005500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081005700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081005800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081005900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081006100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081006201	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081006202	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081006300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081006501	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081006502	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081006900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081007100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081007300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081007500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081007700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081007900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081008100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081008300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081008500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081008600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081008700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081008800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081009100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081009400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081009500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081009600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081009700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081009800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081010000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081010100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081010200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081010300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081010400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081010500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081010600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081010800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081011000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081011100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081011200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081011300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081011400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081011500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081011600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081011700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081011800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081011900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081012000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081012100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081012200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081012301	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081012400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081012500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081012601	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081012602	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081012800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081013000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081013200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081013400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081013500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081013600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081013700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081013800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081014000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081014100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081014201	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081014202	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081014300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081014400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081014500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081014700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081014800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081014900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081015000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081015100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081015200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081015300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081015400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081015500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081015600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081015700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081015801	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081015802	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081015900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081016100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081016300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081016400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081016600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081016800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081016900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081017000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081017102	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081017200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081017400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081017600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081017800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081017901	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081017902	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081018000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081018101	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081018102	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081018200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081018300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081018401	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081018402	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081018501	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081018502	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081018600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081018700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081018800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081018900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081019000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081019200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081019400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081019600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081019800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081019901	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081019902	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081020200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081020400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081020500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081020600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081020800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081021200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081021400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081021601	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081021602	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081022001	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081022002	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081023000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081023200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081023501	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081023502	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081023600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081023800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081024000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081024300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081024500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081024700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081024900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081025100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081025301	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081025302	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081025401	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081025402	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081025500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081025700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081025800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081025900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081026000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081026100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081026200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081026300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081026400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081026501	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081026502	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081026600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081026700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081026901	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081026902	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081027000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081027101	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081027102	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081027200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081027301	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081027302	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081027400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081027500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081027600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081027701	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081027702	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081027800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081027900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081028000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081028100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081028200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081028300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081028400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081028500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081028700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081028801	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081028802	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081028900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081029100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081029300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081029400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081029500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081029700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081030600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081030903	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081030904	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081030905	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081030906	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081031700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081032000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081032700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081032800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081032900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081033000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081033401	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081033403	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081033404	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081033405	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081033700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081033900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081034700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081035100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081035200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081035300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081035700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081035800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081036100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081036300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081036500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081036600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081036700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081036800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081037100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081037300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081037501	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081037502	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081037600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081037700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081037900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081038100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081038400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081039400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081039800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081039901	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081039902	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081040000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081040101	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081040102	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081040200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081040301	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081040302	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081040400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081040501	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081040502	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081040701	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081040702	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081040901	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081040902	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081041100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081041300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081041400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081041500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081042400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081042600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081042700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081043200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081043400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081043701	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081043702	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081043900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081044000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081044301	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081044302	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081044400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081044601	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081044602	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081044800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081045000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081045200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081045400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081045500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081045600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081045700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081045800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081045900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081046000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081046100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081046200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081046300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081046400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081046500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081046600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081046700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081046800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081046901	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081046902	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081047000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081047100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081047200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081047300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081047500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081047600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081047801	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081047802	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081047900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081048000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081048100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081048200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081048301	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081048302	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081048400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081048500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081048900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081049201	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081049202	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081049301	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081049302	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081049500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081049600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081049700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081049900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081050000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081050201	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081050202	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081050400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081050500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081050600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081050700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081050800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081051000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081051100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081051200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081051300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081051500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081051600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081051700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081051800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081052000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081052100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081052200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081052400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081052500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081052600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081052800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081053000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081053100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081053200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081053401	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081053501	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081053601	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081053800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081053901	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081053902	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081054000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081054200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081054500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081054700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081054800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081054900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081055100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081055200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081055300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081055400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081055500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081055600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081055700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081055800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081055900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081056000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081056100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081056200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081056400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081056500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081056600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081056700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081056800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081057700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081057900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081058000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081058100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081058200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081058300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081058500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081058700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081058900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081059000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081059100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081059200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081059300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081059400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081059501	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081059502	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081059600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081059800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081059900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081060000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081060100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081060300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081060600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081060800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081061000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081061200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081061301	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081061400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081061601	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081061602	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081061800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081061900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081062000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081062100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081062200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081062300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081062500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081062600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081062700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081062900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081063000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081063200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081063301	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081063302	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081063500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081063700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081063800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081063900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081064101	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081064500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081064600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081065000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081065401	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081065600	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081065702	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081065703	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081065900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081066000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081066100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081066301	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081066401	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081066402	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081066403	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081066501	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081066701	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081066900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081067100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081067700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081067900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081068000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081068200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081068300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081068700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081069000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081069300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081069400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081069500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081069701	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081069702	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081070300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081070700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081070900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081071100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081071303	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081071304	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081071305	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081071306	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081071701	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081071702	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081071900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081072100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081072300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081072900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081073100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081073700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081073900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081074100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081074300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081074500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081074700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081074900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081075701	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081075702	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081076901	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081076902	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081077300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081077500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081077902	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081077903	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081077904	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081077905	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081077906	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081077907	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081077908	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081078800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081079000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081079200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081079701	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081079702	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081079900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081080301	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081080302	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081080900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081081400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081081800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081083700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081083800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081084000	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081084500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081084601	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081084602	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081084901	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081084902	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081085300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081085500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081085700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081085900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081086100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081086300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081086400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081086500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081086900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081087100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081088400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081088902	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081088903	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081089201	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081090700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081091602	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081091603	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081091800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081091900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081092200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081092500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081092800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081092900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081093401	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081093402	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081093800	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081093900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081094201	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081094202	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081094203	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081094500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081094700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081095400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081096400	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081097202	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081097204	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081097205	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081097206	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081097300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081098100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081098700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081099100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081099200	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081099701	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081099703	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081099704	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081099705	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081099801	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081099802	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081100801	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081100803	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081100804	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081101002	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081101003	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081101004	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081101700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081102900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081103201	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081103202	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081103300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081103900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081104700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081105900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081107201	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081108500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081109300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081109700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081109900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081111300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081112300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081112900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081113300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081113900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081114100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081114700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081115100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081115500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081115700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081115900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081116100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081116301	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081116302	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081116700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081117100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081117500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081118100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081118500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081118700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081118900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081119100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081119300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081119500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081119900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081120100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081120300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081120500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081120701	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081121500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081122300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081122702	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081122703	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081122704	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081124100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081124700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081125700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081126500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081126700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081127700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081129102	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081129103	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081129104	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081130100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081133300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081133900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081134100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081134701	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081134702	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081136700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081137700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081138501	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081138502	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081139900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081140300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081140901	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081140902	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081141700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081142900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081143500	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081144100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081144700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081145101	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081145102	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081145900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081146300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081146700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081147100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081147900	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081148300	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081150701	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081150702	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081152901	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081152902	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081155101	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081155103	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081155104	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081156700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081157101	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081157102	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081157901	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081157902	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081157903	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36081161700	Queens County	New York	Balanced tract (1 = yes, 0 = no)	1
36081162100	Queens County	New York	Balanced tract (1 = yes, 0 = no)	0
36085000300	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	1
36085000600	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085000700	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085000800	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085000900	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085001100	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085001700	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085001800	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085002001	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085002002	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085002100	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085002700	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085002900	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085003300	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085003600	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085003900	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085004001	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085004002	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085004003	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085004004	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085004700	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085005000	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085005901	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085006400	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085006700	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085007001	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085007002	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085007400	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085007500	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085007700	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085008100	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085009601	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085009602	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085009701	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085009702	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085010500	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085011201	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085011203	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085011204	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085011401	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085011402	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085012100	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085012200	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085012500	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085012804	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085012805	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085012806	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085013201	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085013203	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085013204	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085013301	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085013302	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085013400	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085013800	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085014100	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085014604	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085014605	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085014606	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085014607	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085014608	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085014700	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085015100	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085015601	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085015602	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085015603	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085016901	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085017005	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085017007	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085017009	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085017011	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085017012	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085017013	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085017014	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085017015	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085017016	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085017300	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085017600	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085017701	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085017702	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085018100	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085018701	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085018703	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085018704	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085018901	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085018902	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085019700	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085019800	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085020100	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085020701	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085020702	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085020803	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085020804	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085020805	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085020806	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085021300	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085022300	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085022601	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085022602	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085022801	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085023100	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085023900	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	1
36085024401	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085024402	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085024700	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	1
36085024800	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085025100	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085027301	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085027302	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085027702	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085027704	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085027705	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085027706	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085027900	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085029102	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085029104	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085029105	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085029106	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085030301	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085030302	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	1
36085031901	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085031902	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0
36085032300	Richmond County	New York	Balanced tract (1 = yes, 0 = no)	0`
    }
];
