/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 58.0, "minX": 0.0, "maxY": 7073.0, "series": [{"data": [[0.0, 58.0], [0.1, 61.0], [0.2, 61.0], [0.3, 64.0], [0.4, 65.0], [0.5, 67.0], [0.6, 70.0], [0.7, 75.0], [0.8, 81.0], [0.9, 84.0], [1.0, 96.0], [1.1, 101.0], [1.2, 106.0], [1.3, 108.0], [1.4, 110.0], [1.5, 120.0], [1.6, 125.0], [1.7, 136.0], [1.8, 139.0], [1.9, 143.0], [2.0, 143.0], [2.1, 154.0], [2.2, 158.0], [2.3, 161.0], [2.4, 162.0], [2.5, 168.0], [2.6, 169.0], [2.7, 174.0], [2.8, 176.0], [2.9, 181.0], [3.0, 183.0], [3.1, 188.0], [3.2, 191.0], [3.3, 192.0], [3.4, 193.0], [3.5, 197.0], [3.6, 200.0], [3.7, 203.0], [3.8, 205.0], [3.9, 206.0], [4.0, 210.0], [4.1, 213.0], [4.2, 214.0], [4.3, 216.0], [4.4, 220.0], [4.5, 221.0], [4.6, 226.0], [4.7, 228.0], [4.8, 238.0], [4.9, 244.0], [5.0, 245.0], [5.1, 247.0], [5.2, 254.0], [5.3, 260.0], [5.4, 268.0], [5.5, 271.0], [5.6, 277.0], [5.7, 280.0], [5.8, 282.0], [5.9, 283.0], [6.0, 285.0], [6.1, 287.0], [6.2, 290.0], [6.3, 292.0], [6.4, 295.0], [6.5, 297.0], [6.6, 301.0], [6.7, 303.0], [6.8, 304.0], [6.9, 311.0], [7.0, 317.0], [7.1, 319.0], [7.2, 321.0], [7.3, 324.0], [7.4, 330.0], [7.5, 332.0], [7.6, 334.0], [7.7, 338.0], [7.8, 342.0], [7.9, 345.0], [8.0, 347.0], [8.1, 352.0], [8.2, 354.0], [8.3, 358.0], [8.4, 360.0], [8.5, 373.0], [8.6, 380.0], [8.7, 390.0], [8.8, 395.0], [8.9, 396.0], [9.0, 401.0], [9.1, 404.0], [9.2, 409.0], [9.3, 412.0], [9.4, 417.0], [9.5, 419.0], [9.6, 421.0], [9.7, 424.0], [9.8, 424.0], [9.9, 428.0], [10.0, 429.0], [10.1, 434.0], [10.2, 436.0], [10.3, 440.0], [10.4, 444.0], [10.5, 448.0], [10.6, 454.0], [10.7, 460.0], [10.8, 462.0], [10.9, 463.0], [11.0, 466.0], [11.1, 468.0], [11.2, 472.0], [11.3, 479.0], [11.4, 483.0], [11.5, 486.0], [11.6, 493.0], [11.7, 497.0], [11.8, 503.0], [11.9, 504.0], [12.0, 513.0], [12.1, 516.0], [12.2, 516.0], [12.3, 518.0], [12.4, 523.0], [12.5, 525.0], [12.6, 527.0], [12.7, 530.0], [12.8, 534.0], [12.9, 546.0], [13.0, 548.0], [13.1, 552.0], [13.2, 558.0], [13.3, 558.0], [13.4, 562.0], [13.5, 562.0], [13.6, 565.0], [13.7, 572.0], [13.8, 581.0], [13.9, 582.0], [14.0, 585.0], [14.1, 587.0], [14.2, 588.0], [14.3, 589.0], [14.4, 594.0], [14.5, 601.0], [14.6, 608.0], [14.7, 610.0], [14.8, 614.0], [14.9, 619.0], [15.0, 625.0], [15.1, 628.0], [15.2, 640.0], [15.3, 643.0], [15.4, 646.0], [15.5, 649.0], [15.6, 653.0], [15.7, 660.0], [15.8, 666.0], [15.9, 681.0], [16.0, 682.0], [16.1, 686.0], [16.2, 687.0], [16.3, 696.0], [16.4, 698.0], [16.5, 704.0], [16.6, 705.0], [16.7, 709.0], [16.8, 714.0], [16.9, 719.0], [17.0, 721.0], [17.1, 725.0], [17.2, 728.0], [17.3, 734.0], [17.4, 736.0], [17.5, 742.0], [17.6, 747.0], [17.7, 752.0], [17.8, 757.0], [17.9, 768.0], [18.0, 770.0], [18.1, 776.0], [18.2, 781.0], [18.3, 785.0], [18.4, 789.0], [18.5, 795.0], [18.6, 796.0], [18.7, 798.0], [18.8, 801.0], [18.9, 804.0], [19.0, 808.0], [19.1, 811.0], [19.2, 812.0], [19.3, 819.0], [19.4, 825.0], [19.5, 832.0], [19.6, 842.0], [19.7, 858.0], [19.8, 868.0], [19.9, 875.0], [20.0, 883.0], [20.1, 887.0], [20.2, 889.0], [20.3, 892.0], [20.4, 896.0], [20.5, 907.0], [20.6, 913.0], [20.7, 921.0], [20.8, 925.0], [20.9, 930.0], [21.0, 937.0], [21.1, 943.0], [21.2, 946.0], [21.3, 947.0], [21.4, 954.0], [21.5, 956.0], [21.6, 966.0], [21.7, 974.0], [21.8, 977.0], [21.9, 980.0], [22.0, 984.0], [22.1, 989.0], [22.2, 993.0], [22.3, 1001.0], [22.4, 1003.0], [22.5, 1004.0], [22.6, 1008.0], [22.7, 1010.0], [22.8, 1013.0], [22.9, 1018.0], [23.0, 1024.0], [23.1, 1028.0], [23.2, 1029.0], [23.3, 1035.0], [23.4, 1041.0], [23.5, 1045.0], [23.6, 1046.0], [23.7, 1049.0], [23.8, 1053.0], [23.9, 1067.0], [24.0, 1068.0], [24.1, 1081.0], [24.2, 1088.0], [24.3, 1091.0], [24.4, 1092.0], [24.5, 1096.0], [24.6, 1098.0], [24.7, 1105.0], [24.8, 1107.0], [24.9, 1116.0], [25.0, 1120.0], [25.1, 1125.0], [25.2, 1129.0], [25.3, 1148.0], [25.4, 1151.0], [25.5, 1152.0], [25.6, 1159.0], [25.7, 1164.0], [25.8, 1168.0], [25.9, 1173.0], [26.0, 1177.0], [26.1, 1181.0], [26.2, 1185.0], [26.3, 1192.0], [26.4, 1197.0], [26.5, 1200.0], [26.6, 1204.0], [26.7, 1211.0], [26.8, 1213.0], [26.9, 1219.0], [27.0, 1221.0], [27.1, 1223.0], [27.2, 1227.0], [27.3, 1236.0], [27.4, 1247.0], [27.5, 1248.0], [27.6, 1256.0], [27.7, 1259.0], [27.8, 1260.0], [27.9, 1261.0], [28.0, 1268.0], [28.1, 1270.0], [28.2, 1273.0], [28.3, 1274.0], [28.4, 1275.0], [28.5, 1281.0], [28.6, 1286.0], [28.7, 1287.0], [28.8, 1295.0], [28.9, 1297.0], [29.0, 1308.0], [29.1, 1313.0], [29.2, 1326.0], [29.3, 1342.0], [29.4, 1344.0], [29.5, 1346.0], [29.6, 1349.0], [29.7, 1351.0], [29.8, 1364.0], [29.9, 1370.0], [30.0, 1374.0], [30.1, 1374.0], [30.2, 1383.0], [30.3, 1383.0], [30.4, 1390.0], [30.5, 1392.0], [30.6, 1393.0], [30.7, 1397.0], [30.8, 1404.0], [30.9, 1406.0], [31.0, 1409.0], [31.1, 1412.0], [31.2, 1416.0], [31.3, 1419.0], [31.4, 1421.0], [31.5, 1426.0], [31.6, 1430.0], [31.7, 1433.0], [31.8, 1434.0], [31.9, 1437.0], [32.0, 1441.0], [32.1, 1444.0], [32.2, 1449.0], [32.3, 1451.0], [32.4, 1456.0], [32.5, 1460.0], [32.6, 1462.0], [32.7, 1467.0], [32.8, 1469.0], [32.9, 1482.0], [33.0, 1484.0], [33.1, 1492.0], [33.2, 1498.0], [33.3, 1505.0], [33.4, 1506.0], [33.5, 1511.0], [33.6, 1518.0], [33.7, 1527.0], [33.8, 1530.0], [33.9, 1536.0], [34.0, 1543.0], [34.1, 1552.0], [34.2, 1560.0], [34.3, 1566.0], [34.4, 1569.0], [34.5, 1575.0], [34.6, 1576.0], [34.7, 1581.0], [34.8, 1589.0], [34.9, 1591.0], [35.0, 1604.0], [35.1, 1606.0], [35.2, 1611.0], [35.3, 1612.0], [35.4, 1616.0], [35.5, 1618.0], [35.6, 1620.0], [35.7, 1622.0], [35.8, 1630.0], [35.9, 1631.0], [36.0, 1636.0], [36.1, 1640.0], [36.2, 1644.0], [36.3, 1645.0], [36.4, 1652.0], [36.5, 1658.0], [36.6, 1667.0], [36.7, 1670.0], [36.8, 1672.0], [36.9, 1676.0], [37.0, 1679.0], [37.1, 1681.0], [37.2, 1684.0], [37.3, 1692.0], [37.4, 1700.0], [37.5, 1702.0], [37.6, 1706.0], [37.7, 1708.0], [37.8, 1713.0], [37.9, 1714.0], [38.0, 1723.0], [38.1, 1724.0], [38.2, 1727.0], [38.3, 1736.0], [38.4, 1739.0], [38.5, 1740.0], [38.6, 1744.0], [38.7, 1745.0], [38.8, 1748.0], [38.9, 1752.0], [39.0, 1753.0], [39.1, 1756.0], [39.2, 1757.0], [39.3, 1760.0], [39.4, 1765.0], [39.5, 1767.0], [39.6, 1768.0], [39.7, 1772.0], [39.8, 1776.0], [39.9, 1779.0], [40.0, 1782.0], [40.1, 1786.0], [40.2, 1788.0], [40.3, 1792.0], [40.4, 1795.0], [40.5, 1804.0], [40.6, 1814.0], [40.7, 1816.0], [40.8, 1818.0], [40.9, 1821.0], [41.0, 1823.0], [41.1, 1828.0], [41.2, 1832.0], [41.3, 1837.0], [41.4, 1838.0], [41.5, 1842.0], [41.6, 1845.0], [41.7, 1848.0], [41.8, 1851.0], [41.9, 1853.0], [42.0, 1856.0], [42.1, 1862.0], [42.2, 1866.0], [42.3, 1872.0], [42.4, 1876.0], [42.5, 1876.0], [42.6, 1884.0], [42.7, 1886.0], [42.8, 1893.0], [42.9, 1894.0], [43.0, 1896.0], [43.1, 1896.0], [43.2, 1902.0], [43.3, 1904.0], [43.4, 1909.0], [43.5, 1912.0], [43.6, 1914.0], [43.7, 1915.0], [43.8, 1919.0], [43.9, 1921.0], [44.0, 1936.0], [44.1, 1939.0], [44.2, 1942.0], [44.3, 1943.0], [44.4, 1948.0], [44.5, 1950.0], [44.6, 1960.0], [44.7, 1961.0], [44.8, 1964.0], [44.9, 1967.0], [45.0, 1970.0], [45.1, 1981.0], [45.2, 1987.0], [45.3, 1988.0], [45.4, 1996.0], [45.5, 1997.0], [45.6, 2002.0], [45.7, 2006.0], [45.8, 2012.0], [45.9, 2016.0], [46.0, 2021.0], [46.1, 2024.0], [46.2, 2027.0], [46.3, 2031.0], [46.4, 2032.0], [46.5, 2044.0], [46.6, 2055.0], [46.7, 2057.0], [46.8, 2060.0], [46.9, 2063.0], [47.0, 2068.0], [47.1, 2076.0], [47.2, 2077.0], [47.3, 2081.0], [47.4, 2082.0], [47.5, 2090.0], [47.6, 2095.0], [47.7, 2102.0], [47.8, 2105.0], [47.9, 2109.0], [48.0, 2119.0], [48.1, 2124.0], [48.2, 2126.0], [48.3, 2134.0], [48.4, 2139.0], [48.5, 2148.0], [48.6, 2152.0], [48.7, 2157.0], [48.8, 2162.0], [48.9, 2164.0], [49.0, 2169.0], [49.1, 2172.0], [49.2, 2180.0], [49.3, 2182.0], [49.4, 2186.0], [49.5, 2189.0], [49.6, 2191.0], [49.7, 2196.0], [49.8, 2201.0], [49.9, 2201.0], [50.0, 2203.0], [50.1, 2204.0], [50.2, 2210.0], [50.3, 2211.0], [50.4, 2213.0], [50.5, 2213.0], [50.6, 2215.0], [50.7, 2216.0], [50.8, 2219.0], [50.9, 2224.0], [51.0, 2231.0], [51.1, 2231.0], [51.2, 2236.0], [51.3, 2237.0], [51.4, 2240.0], [51.5, 2240.0], [51.6, 2242.0], [51.7, 2244.0], [51.8, 2248.0], [51.9, 2250.0], [52.0, 2251.0], [52.1, 2254.0], [52.2, 2256.0], [52.3, 2257.0], [52.4, 2259.0], [52.5, 2260.0], [52.6, 2262.0], [52.7, 2262.0], [52.8, 2265.0], [52.9, 2267.0], [53.0, 2268.0], [53.1, 2269.0], [53.2, 2272.0], [53.3, 2274.0], [53.4, 2275.0], [53.5, 2279.0], [53.6, 2281.0], [53.7, 2282.0], [53.8, 2283.0], [53.9, 2285.0], [54.0, 2287.0], [54.1, 2288.0], [54.2, 2289.0], [54.3, 2290.0], [54.4, 2292.0], [54.5, 2293.0], [54.6, 2294.0], [54.7, 2296.0], [54.8, 2297.0], [54.9, 2299.0], [55.0, 2300.0], [55.1, 2302.0], [55.2, 2302.0], [55.3, 2303.0], [55.4, 2304.0], [55.5, 2305.0], [55.6, 2305.0], [55.7, 2308.0], [55.8, 2309.0], [55.9, 2309.0], [56.0, 2310.0], [56.1, 2312.0], [56.2, 2312.0], [56.3, 2314.0], [56.4, 2315.0], [56.5, 2316.0], [56.6, 2316.0], [56.7, 2317.0], [56.8, 2318.0], [56.9, 2320.0], [57.0, 2320.0], [57.1, 2321.0], [57.2, 2322.0], [57.3, 2323.0], [57.4, 2324.0], [57.5, 2324.0], [57.6, 2325.0], [57.7, 2325.0], [57.8, 2328.0], [57.9, 2328.0], [58.0, 2329.0], [58.1, 2331.0], [58.2, 2332.0], [58.3, 2332.0], [58.4, 2333.0], [58.5, 2336.0], [58.6, 2336.0], [58.7, 2337.0], [58.8, 2338.0], [58.9, 2339.0], [59.0, 2340.0], [59.1, 2340.0], [59.2, 2342.0], [59.3, 2343.0], [59.4, 2344.0], [59.5, 2344.0], [59.6, 2346.0], [59.7, 2347.0], [59.8, 2350.0], [59.9, 2351.0], [60.0, 2352.0], [60.1, 2355.0], [60.2, 2356.0], [60.3, 2358.0], [60.4, 2359.0], [60.5, 2362.0], [60.6, 2363.0], [60.7, 2366.0], [60.8, 2369.0], [60.9, 2369.0], [61.0, 2370.0], [61.1, 2372.0], [61.2, 2373.0], [61.3, 2375.0], [61.4, 2376.0], [61.5, 2376.0], [61.6, 2377.0], [61.7, 2379.0], [61.8, 2379.0], [61.9, 2380.0], [62.0, 2380.0], [62.1, 2381.0], [62.2, 2384.0], [62.3, 2386.0], [62.4, 2387.0], [62.5, 2388.0], [62.6, 2389.0], [62.7, 2390.0], [62.8, 2392.0], [62.9, 2393.0], [63.0, 2394.0], [63.1, 2395.0], [63.2, 2397.0], [63.3, 2399.0], [63.4, 2400.0], [63.5, 2401.0], [63.6, 2401.0], [63.7, 2402.0], [63.8, 2403.0], [63.9, 2404.0], [64.0, 2407.0], [64.1, 2408.0], [64.2, 2410.0], [64.3, 2413.0], [64.4, 2415.0], [64.5, 2416.0], [64.6, 2417.0], [64.7, 2419.0], [64.8, 2419.0], [64.9, 2421.0], [65.0, 2422.0], [65.1, 2424.0], [65.2, 2426.0], [65.3, 2427.0], [65.4, 2429.0], [65.5, 2430.0], [65.6, 2430.0], [65.7, 2432.0], [65.8, 2433.0], [65.9, 2435.0], [66.0, 2436.0], [66.1, 2437.0], [66.2, 2437.0], [66.3, 2438.0], [66.4, 2439.0], [66.5, 2440.0], [66.6, 2442.0], [66.7, 2443.0], [66.8, 2444.0], [66.9, 2445.0], [67.0, 2446.0], [67.1, 2448.0], [67.2, 2448.0], [67.3, 2449.0], [67.4, 2450.0], [67.5, 2451.0], [67.6, 2452.0], [67.7, 2453.0], [67.8, 2454.0], [67.9, 2455.0], [68.0, 2456.0], [68.1, 2457.0], [68.2, 2458.0], [68.3, 2458.0], [68.4, 2459.0], [68.5, 2459.0], [68.6, 2460.0], [68.7, 2461.0], [68.8, 2463.0], [68.9, 2464.0], [69.0, 2464.0], [69.1, 2465.0], [69.2, 2465.0], [69.3, 2466.0], [69.4, 2466.0], [69.5, 2468.0], [69.6, 2470.0], [69.7, 2472.0], [69.8, 2473.0], [69.9, 2475.0], [70.0, 2476.0], [70.1, 2476.0], [70.2, 2476.0], [70.3, 2478.0], [70.4, 2478.0], [70.5, 2479.0], [70.6, 2479.0], [70.7, 2480.0], [70.8, 2480.0], [70.9, 2482.0], [71.0, 2483.0], [71.1, 2484.0], [71.2, 2484.0], [71.3, 2486.0], [71.4, 2487.0], [71.5, 2488.0], [71.6, 2489.0], [71.7, 2493.0], [71.8, 2494.0], [71.9, 2495.0], [72.0, 2496.0], [72.1, 2496.0], [72.2, 2496.0], [72.3, 2498.0], [72.4, 2498.0], [72.5, 2498.0], [72.6, 2498.0], [72.7, 2499.0], [72.8, 2501.0], [72.9, 2502.0], [73.0, 2503.0], [73.1, 2504.0], [73.2, 2505.0], [73.3, 2505.0], [73.4, 2506.0], [73.5, 2507.0], [73.6, 2508.0], [73.7, 2509.0], [73.8, 2510.0], [73.9, 2510.0], [74.0, 2511.0], [74.1, 2513.0], [74.2, 2515.0], [74.3, 2516.0], [74.4, 2517.0], [74.5, 2518.0], [74.6, 2518.0], [74.7, 2519.0], [74.8, 2521.0], [74.9, 2522.0], [75.0, 2523.0], [75.1, 2523.0], [75.2, 2524.0], [75.3, 2524.0], [75.4, 2527.0], [75.5, 2527.0], [75.6, 2528.0], [75.7, 2528.0], [75.8, 2532.0], [75.9, 2532.0], [76.0, 2532.0], [76.1, 2533.0], [76.2, 2534.0], [76.3, 2536.0], [76.4, 2536.0], [76.5, 2536.0], [76.6, 2538.0], [76.7, 2540.0], [76.8, 2542.0], [76.9, 2543.0], [77.0, 2543.0], [77.1, 2545.0], [77.2, 2545.0], [77.3, 2547.0], [77.4, 2547.0], [77.5, 2548.0], [77.6, 2550.0], [77.7, 2553.0], [77.8, 2553.0], [77.9, 2554.0], [78.0, 2555.0], [78.1, 2558.0], [78.2, 2559.0], [78.3, 2560.0], [78.4, 2560.0], [78.5, 2561.0], [78.6, 2562.0], [78.7, 2563.0], [78.8, 2564.0], [78.9, 2565.0], [79.0, 2565.0], [79.1, 2566.0], [79.2, 2566.0], [79.3, 2568.0], [79.4, 2568.0], [79.5, 2570.0], [79.6, 2572.0], [79.7, 2572.0], [79.8, 2573.0], [79.9, 2576.0], [80.0, 2576.0], [80.1, 2577.0], [80.2, 2578.0], [80.3, 2579.0], [80.4, 2580.0], [80.5, 2582.0], [80.6, 2582.0], [80.7, 2583.0], [80.8, 2584.0], [80.9, 2585.0], [81.0, 2586.0], [81.1, 2588.0], [81.2, 2588.0], [81.3, 2590.0], [81.4, 2592.0], [81.5, 2592.0], [81.6, 2593.0], [81.7, 2595.0], [81.8, 2597.0], [81.9, 2598.0], [82.0, 2598.0], [82.1, 2599.0], [82.2, 2601.0], [82.3, 2602.0], [82.4, 2604.0], [82.5, 2604.0], [82.6, 2606.0], [82.7, 2607.0], [82.8, 2607.0], [82.9, 2608.0], [83.0, 2609.0], [83.1, 2610.0], [83.2, 2614.0], [83.3, 2615.0], [83.4, 2617.0], [83.5, 2620.0], [83.6, 2623.0], [83.7, 2624.0], [83.8, 2627.0], [83.9, 2628.0], [84.0, 2631.0], [84.1, 2632.0], [84.2, 2635.0], [84.3, 2636.0], [84.4, 2636.0], [84.5, 2638.0], [84.6, 2640.0], [84.7, 2640.0], [84.8, 2642.0], [84.9, 2645.0], [85.0, 2647.0], [85.1, 2649.0], [85.2, 2651.0], [85.3, 2652.0], [85.4, 2655.0], [85.5, 2656.0], [85.6, 2657.0], [85.7, 2658.0], [85.8, 2660.0], [85.9, 2663.0], [86.0, 2664.0], [86.1, 2666.0], [86.2, 2666.0], [86.3, 2669.0], [86.4, 2671.0], [86.5, 2675.0], [86.6, 2676.0], [86.7, 2678.0], [86.8, 2679.0], [86.9, 2680.0], [87.0, 2682.0], [87.1, 2685.0], [87.2, 2687.0], [87.3, 2688.0], [87.4, 2689.0], [87.5, 2689.0], [87.6, 2692.0], [87.7, 2692.0], [87.8, 2694.0], [87.9, 2695.0], [88.0, 2696.0], [88.1, 2697.0], [88.2, 2699.0], [88.3, 2699.0], [88.4, 2700.0], [88.5, 2702.0], [88.6, 2704.0], [88.7, 2705.0], [88.8, 2707.0], [88.9, 2707.0], [89.0, 2708.0], [89.1, 2708.0], [89.2, 2710.0], [89.3, 2711.0], [89.4, 2711.0], [89.5, 2712.0], [89.6, 2716.0], [89.7, 2718.0], [89.8, 2723.0], [89.9, 2725.0], [90.0, 2727.0], [90.1, 2727.0], [90.2, 2728.0], [90.3, 2730.0], [90.4, 2730.0], [90.5, 2732.0], [90.6, 2734.0], [90.7, 2736.0], [90.8, 2740.0], [90.9, 2741.0], [91.0, 2743.0], [91.1, 2744.0], [91.2, 2745.0], [91.3, 2749.0], [91.4, 2750.0], [91.5, 2754.0], [91.6, 2756.0], [91.7, 2757.0], [91.8, 2761.0], [91.9, 2764.0], [92.0, 2765.0], [92.1, 2770.0], [92.2, 2773.0], [92.3, 2776.0], [92.4, 2777.0], [92.5, 2779.0], [92.6, 2779.0], [92.7, 2781.0], [92.8, 2782.0], [92.9, 2786.0], [93.0, 2787.0], [93.1, 2790.0], [93.2, 2792.0], [93.3, 2794.0], [93.4, 2796.0], [93.5, 2798.0], [93.6, 2799.0], [93.7, 2801.0], [93.8, 2804.0], [93.9, 2807.0], [94.0, 2810.0], [94.1, 2814.0], [94.2, 2818.0], [94.3, 2821.0], [94.4, 2824.0], [94.5, 2826.0], [94.6, 2827.0], [94.7, 2832.0], [94.8, 2836.0], [94.9, 2839.0], [95.0, 2840.0], [95.1, 2844.0], [95.2, 2844.0], [95.3, 2848.0], [95.4, 2859.0], [95.5, 2864.0], [95.6, 2869.0], [95.7, 2882.0], [95.8, 2885.0], [95.9, 2893.0], [96.0, 2895.0], [96.1, 2898.0], [96.2, 2900.0], [96.3, 2904.0], [96.4, 2915.0], [96.5, 2922.0], [96.6, 2924.0], [96.7, 2934.0], [96.8, 2936.0], [96.9, 2941.0], [97.0, 2943.0], [97.1, 2963.0], [97.2, 2976.0], [97.3, 2984.0], [97.4, 2992.0], [97.5, 3002.0], [97.6, 3045.0], [97.7, 3081.0], [97.8, 3140.0], [97.9, 3174.0], [98.0, 3259.0], [98.1, 3331.0], [98.2, 3559.0], [98.3, 3714.0], [98.4, 4087.0], [98.5, 4225.0], [98.6, 4272.0], [98.7, 4336.0], [98.8, 4428.0], [98.9, 4517.0], [99.0, 4560.0], [99.1, 4652.0], [99.2, 4714.0], [99.3, 4752.0], [99.4, 4796.0], [99.5, 4841.0], [99.6, 4932.0], [99.7, 5053.0], [99.8, 5152.0], [99.9, 6848.0]], "isOverall": false, "label": "/user/search/", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 234.0, "series": [{"data": [[0.0, 26.0], [600.0, 50.0], [700.0, 57.0], [800.0, 42.0], [900.0, 45.0], [1000.0, 60.0], [1100.0, 45.0], [1200.0, 61.0], [1300.0, 45.0], [1400.0, 62.0], [1500.0, 44.0], [1600.0, 60.0], [1700.0, 76.0], [1800.0, 66.0], [1900.0, 60.0], [2000.0, 54.0], [2100.0, 51.0], [2200.0, 129.0], [2300.0, 209.0], [2400.0, 234.0], [2500.0, 233.0], [2600.0, 155.0], [2700.0, 131.0], [2800.0, 64.0], [2900.0, 31.0], [3000.0, 7.0], [3100.0, 5.0], [3200.0, 4.0], [3300.0, 3.0], [3500.0, 1.0], [3700.0, 2.0], [3600.0, 1.0], [4000.0, 2.0], [4300.0, 4.0], [4200.0, 5.0], [4500.0, 4.0], [4400.0, 2.0], [4600.0, 4.0], [4700.0, 6.0], [4800.0, 3.0], [4900.0, 3.0], [5100.0, 2.0], [5000.0, 2.0], [5200.0, 1.0], [6800.0, 1.0], [7000.0, 2.0], [100.0, 63.0], [200.0, 74.0], [300.0, 60.0], [400.0, 69.0], [500.0, 67.0]], "isOverall": false, "label": "/user/search/", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 7000.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 292.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 1661.0, "series": [{"data": [[0.0, 292.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 534.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 1661.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 71.29435282358827, "minX": 1.78492116E12, "maxY": 89.8168724279835, "series": [{"data": [[1.78492116E12, 71.29435282358827], [1.78492122E12, 89.8168724279835]], "isOverall": false, "label": "otus", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.78492122E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 18000000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 269.0833333333333, "minX": 1.0, "maxY": 2503.2864279766845, "series": [{"data": [[2.0, 316.4], [3.0, 279.75], [4.0, 319.75], [5.0, 445.8888888888889], [6.0, 425.72727272727275], [7.0, 879.0], [8.0, 699.7272727272727], [9.0, 390.2857142857143], [10.0, 436.45454545454544], [11.0, 444.7692307692307], [12.0, 433.6], [13.0, 269.0833333333333], [14.0, 739.8181818181819], [15.0, 704.25], [16.0, 613.7333333333333], [17.0, 518.0], [18.0, 541.0], [19.0, 612.1666666666667], [20.0, 725.8666666666667], [21.0, 605.0], [22.0, 629.4166666666667], [23.0, 738.8181818181818], [24.0, 738.7142857142858], [25.0, 819.7777777777778], [26.0, 770.4117647058824], [27.0, 783.4545454545454], [28.0, 760.0000000000001], [29.0, 740.1875], [30.0, 861.4166666666666], [31.0, 805.1428571428571], [32.0, 869.6666666666666], [33.0, 820.4117647058823], [34.0, 952.1999999999999], [35.0, 972.6153846153845], [36.0, 1023.0], [37.0, 1046.625], [38.0, 1007.5384615384615], [39.0, 940.1250000000001], [40.0, 983.5833333333334], [41.0, 964.3076923076923], [42.0, 1055.909090909091], [43.0, 1112.7142857142858], [44.0, 1231.5], [45.0, 1322.7333333333333], [46.0, 1357.5384615384614], [47.0, 1248.9285714285716], [48.0, 1199.0714285714287], [49.0, 1145.7500000000002], [50.0, 1185.1666666666667], [51.0, 1177.4285714285713], [52.0, 1165.1538461538462], [53.0, 1456.6666666666667], [54.0, 1237.0], [55.0, 1546.1666666666667], [56.0, 1311.6153846153845], [57.0, 1432.9375000000002], [58.0, 1638.6666666666663], [59.0, 1467.6666666666667], [60.0, 1347.5], [61.0, 1297.5555555555557], [62.0, 1533.5333333333333], [63.0, 1505.181818181818], [64.0, 1591.857142857143], [65.0, 1645.3636363636363], [66.0, 1614.0], [67.0, 1597.75], [68.0, 1679.2499999999998], [69.0, 1573.0000000000002], [70.0, 1578.0833333333335], [71.0, 1529.142857142857], [72.0, 1337.2727272727273], [73.0, 1714.230769230769], [74.0, 1648.8461538461538], [75.0, 1823.875], [76.0, 1916.2105263157894], [77.0, 1858.6666666666667], [78.0, 2015.4999999999998], [79.0, 1952.0000000000002], [80.0, 1667.1538461538462], [81.0, 1858.7272727272727], [82.0, 1621.0833333333333], [83.0, 2009.9999999999995], [84.0, 1949.294117647059], [85.0, 2081.909090909091], [86.0, 1907.235294117647], [87.0, 2149.5000000000005], [88.0, 1959.5454545454545], [89.0, 1603.1333333333332], [90.0, 1823.375], [91.0, 2056.6923076923076], [92.0, 1818.6470588235293], [93.0, 2212.9375], [94.0, 1842.416666666667], [95.0, 1893.6153846153848], [96.0, 2240.785714285714], [97.0, 2061.4], [98.0, 1858.3333333333333], [99.0, 2252.2727272727275], [100.0, 2503.2864279766845], [1.0, 562.2]], "isOverall": false, "label": "/user/search/", "isController": false}, {"data": [[74.91395255327703, 1864.4169682348204]], "isOverall": false, "label": "/user/search/-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 5070.6, "minX": 1.78492116E12, "maxY": 41220.6, "series": [{"data": [[1.78492116E12, 41220.6], [1.78492122E12, 10011.6]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.78492116E12, 20877.1], [1.78492122E12, 5070.6]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.78492122E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 18000000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 1702.0079960019982, "minX": 1.78492116E12, "maxY": 2533.1008230452685, "series": [{"data": [[1.78492116E12, 1702.0079960019982], [1.78492122E12, 2533.1008230452685]], "isOverall": false, "label": "/user/search/", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.78492122E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 18000000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 1702.0019990005, "minX": 1.78492116E12, "maxY": 2533.0967078189265, "series": [{"data": [[1.78492116E12, 1702.0019990005], [1.78492122E12, 2533.0967078189265]], "isOverall": false, "label": "/user/search/", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.78492122E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 18000000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.78492116E12, "maxY": 0.02748625687156422, "series": [{"data": [[1.78492116E12, 0.02748625687156422], [1.78492122E12, 0.0]], "isOverall": false, "label": "/user/search/", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.78492122E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 18000000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 58.0, "minX": 1.78492116E12, "maxY": 7073.0, "series": [{"data": [[1.78492116E12, 7053.0], [1.78492122E12, 7073.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.78492116E12, 2697.0], [1.78492122E12, 2799.3]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.78492116E12, 4319.040000000001], [1.78492122E12, 4994.71]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.78492116E12, 2824.0], [1.78492122E12, 2897.3]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.78492116E12, 58.0], [1.78492122E12, 143.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.78492116E12, 1818.0], [1.78492122E12, 2504.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.78492122E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 18000000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 61.0, "minX": 3.0, "maxY": 2821.0, "series": [{"data": [[33.0, 2512.5], [32.0, 2488.0], [34.0, 1615.0], [35.0, 2821.0], [36.0, 2529.5], [37.0, 2528.0], [39.0, 860.0], [38.0, 1434.0], [41.0, 2188.0], [40.0, 2320.5], [43.0, 1388.0], [42.0, 1792.5], [45.0, 1258.5], [44.0, 1970.0], [47.0, 2297.0], [46.0, 2380.5], [3.0, 61.0], [48.0, 1665.0], [49.0, 2470.0], [15.0, 2606.0], [26.0, 165.5], [31.0, 81.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 49.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 61.0, "minX": 3.0, "maxY": 2821.0, "series": [{"data": [[33.0, 2512.5], [32.0, 2488.0], [34.0, 1614.5], [35.0, 2821.0], [36.0, 2529.5], [37.0, 2528.0], [39.0, 860.0], [38.0, 1434.0], [41.0, 2188.0], [40.0, 2320.5], [43.0, 1388.0], [42.0, 1792.5], [45.0, 1258.5], [44.0, 1970.0], [47.0, 2297.0], [46.0, 2380.5], [3.0, 61.0], [48.0, 1664.5], [49.0, 2470.0], [15.0, 2606.0], [26.0, 165.5], [31.0, 81.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 49.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 6.433333333333334, "minX": 1.78492116E12, "maxY": 35.016666666666666, "series": [{"data": [[1.78492116E12, 35.016666666666666], [1.78492122E12, 6.433333333333334]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.78492122E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 18000000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 8.1, "minX": 1.78492116E12, "maxY": 33.35, "series": [{"data": [[1.78492116E12, 33.35], [1.78492122E12, 8.1]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.78492122E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 18000000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 8.1, "minX": 1.78492116E12, "maxY": 33.35, "series": [{"data": [[1.78492116E12, 33.35], [1.78492122E12, 8.1]], "isOverall": false, "label": "/user/search/-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.78492122E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 18000000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 8.1, "minX": 1.78492116E12, "maxY": 33.35, "series": [{"data": [[1.78492116E12, 33.35], [1.78492122E12, 8.1]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.78492122E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 18000000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

