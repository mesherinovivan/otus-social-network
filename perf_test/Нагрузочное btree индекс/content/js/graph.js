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
        data: {"result": {"minY": 60.0, "minX": 0.0, "maxY": 5056.0, "series": [{"data": [[0.0, 60.0], [0.1, 60.0], [0.2, 62.0], [0.3, 64.0], [0.4, 64.0], [0.5, 68.0], [0.6, 72.0], [0.7, 73.0], [0.8, 74.0], [0.9, 79.0], [1.0, 84.0], [1.1, 84.0], [1.2, 87.0], [1.3, 88.0], [1.4, 92.0], [1.5, 95.0], [1.6, 96.0], [1.7, 99.0], [1.8, 100.0], [1.9, 101.0], [2.0, 102.0], [2.1, 103.0], [2.2, 106.0], [2.3, 107.0], [2.4, 107.0], [2.5, 109.0], [2.6, 110.0], [2.7, 113.0], [2.8, 117.0], [2.9, 118.0], [3.0, 121.0], [3.1, 121.0], [3.2, 127.0], [3.3, 129.0], [3.4, 130.0], [3.5, 135.0], [3.6, 137.0], [3.7, 139.0], [3.8, 147.0], [3.9, 151.0], [4.0, 154.0], [4.1, 159.0], [4.2, 164.0], [4.3, 175.0], [4.4, 179.0], [4.5, 184.0], [4.6, 193.0], [4.7, 198.0], [4.8, 201.0], [4.9, 203.0], [5.0, 207.0], [5.1, 212.0], [5.2, 213.0], [5.3, 216.0], [5.4, 218.0], [5.5, 222.0], [5.6, 227.0], [5.7, 229.0], [5.8, 235.0], [5.9, 239.0], [6.0, 239.0], [6.1, 244.0], [6.2, 250.0], [6.3, 254.0], [6.4, 256.0], [6.5, 258.0], [6.6, 260.0], [6.7, 265.0], [6.8, 268.0], [6.9, 279.0], [7.0, 280.0], [7.1, 284.0], [7.2, 287.0], [7.3, 289.0], [7.4, 292.0], [7.5, 293.0], [7.6, 297.0], [7.7, 301.0], [7.8, 304.0], [7.9, 306.0], [8.0, 311.0], [8.1, 317.0], [8.2, 320.0], [8.3, 322.0], [8.4, 325.0], [8.5, 328.0], [8.6, 333.0], [8.7, 337.0], [8.8, 337.0], [8.9, 347.0], [9.0, 352.0], [9.1, 356.0], [9.2, 360.0], [9.3, 361.0], [9.4, 370.0], [9.5, 373.0], [9.6, 373.0], [9.7, 376.0], [9.8, 379.0], [9.9, 388.0], [10.0, 395.0], [10.1, 396.0], [10.2, 399.0], [10.3, 399.0], [10.4, 404.0], [10.5, 408.0], [10.6, 415.0], [10.7, 418.0], [10.8, 419.0], [10.9, 420.0], [11.0, 422.0], [11.1, 428.0], [11.2, 432.0], [11.3, 435.0], [11.4, 436.0], [11.5, 441.0], [11.6, 442.0], [11.7, 446.0], [11.8, 449.0], [11.9, 451.0], [12.0, 452.0], [12.1, 455.0], [12.2, 463.0], [12.3, 468.0], [12.4, 468.0], [12.5, 471.0], [12.6, 471.0], [12.7, 473.0], [12.8, 479.0], [12.9, 480.0], [13.0, 484.0], [13.1, 487.0], [13.2, 488.0], [13.3, 492.0], [13.4, 495.0], [13.5, 496.0], [13.6, 499.0], [13.7, 500.0], [13.8, 502.0], [13.9, 505.0], [14.0, 514.0], [14.1, 515.0], [14.2, 518.0], [14.3, 523.0], [14.4, 526.0], [14.5, 528.0], [14.6, 530.0], [14.7, 531.0], [14.8, 536.0], [14.9, 544.0], [15.0, 545.0], [15.1, 549.0], [15.2, 552.0], [15.3, 559.0], [15.4, 569.0], [15.5, 571.0], [15.6, 580.0], [15.7, 580.0], [15.8, 592.0], [15.9, 594.0], [16.0, 595.0], [16.1, 598.0], [16.2, 599.0], [16.3, 605.0], [16.4, 611.0], [16.5, 617.0], [16.6, 621.0], [16.7, 626.0], [16.8, 628.0], [16.9, 630.0], [17.0, 632.0], [17.1, 635.0], [17.2, 638.0], [17.3, 639.0], [17.4, 641.0], [17.5, 641.0], [17.6, 644.0], [17.7, 644.0], [17.8, 646.0], [17.9, 650.0], [18.0, 651.0], [18.1, 656.0], [18.2, 661.0], [18.3, 663.0], [18.4, 666.0], [18.5, 669.0], [18.6, 671.0], [18.7, 672.0], [18.8, 674.0], [18.9, 679.0], [19.0, 681.0], [19.1, 683.0], [19.2, 685.0], [19.3, 689.0], [19.4, 690.0], [19.5, 692.0], [19.6, 694.0], [19.7, 695.0], [19.8, 698.0], [19.9, 701.0], [20.0, 703.0], [20.1, 708.0], [20.2, 716.0], [20.3, 718.0], [20.4, 720.0], [20.5, 729.0], [20.6, 732.0], [20.7, 736.0], [20.8, 739.0], [20.9, 741.0], [21.0, 747.0], [21.1, 752.0], [21.2, 755.0], [21.3, 763.0], [21.4, 768.0], [21.5, 778.0], [21.6, 781.0], [21.7, 787.0], [21.8, 792.0], [21.9, 794.0], [22.0, 801.0], [22.1, 804.0], [22.2, 806.0], [22.3, 809.0], [22.4, 814.0], [22.5, 820.0], [22.6, 825.0], [22.7, 830.0], [22.8, 832.0], [22.9, 833.0], [23.0, 837.0], [23.1, 840.0], [23.2, 844.0], [23.3, 848.0], [23.4, 852.0], [23.5, 859.0], [23.6, 865.0], [23.7, 868.0], [23.8, 873.0], [23.9, 887.0], [24.0, 890.0], [24.1, 896.0], [24.2, 897.0], [24.3, 900.0], [24.4, 911.0], [24.5, 914.0], [24.6, 922.0], [24.7, 926.0], [24.8, 931.0], [24.9, 936.0], [25.0, 941.0], [25.1, 945.0], [25.2, 950.0], [25.3, 956.0], [25.4, 959.0], [25.5, 964.0], [25.6, 975.0], [25.7, 983.0], [25.8, 984.0], [25.9, 988.0], [26.0, 991.0], [26.1, 994.0], [26.2, 997.0], [26.3, 997.0], [26.4, 1000.0], [26.5, 1003.0], [26.6, 1005.0], [26.7, 1014.0], [26.8, 1016.0], [26.9, 1021.0], [27.0, 1024.0], [27.1, 1025.0], [27.2, 1028.0], [27.3, 1035.0], [27.4, 1036.0], [27.5, 1041.0], [27.6, 1044.0], [27.7, 1046.0], [27.8, 1047.0], [27.9, 1055.0], [28.0, 1072.0], [28.1, 1073.0], [28.2, 1075.0], [28.3, 1076.0], [28.4, 1080.0], [28.5, 1090.0], [28.6, 1097.0], [28.7, 1100.0], [28.8, 1104.0], [28.9, 1105.0], [29.0, 1110.0], [29.1, 1111.0], [29.2, 1116.0], [29.3, 1136.0], [29.4, 1136.0], [29.5, 1151.0], [29.6, 1154.0], [29.7, 1166.0], [29.8, 1185.0], [29.9, 1194.0], [30.0, 1203.0], [30.1, 1204.0], [30.2, 1207.0], [30.3, 1216.0], [30.4, 1219.0], [30.5, 1221.0], [30.6, 1227.0], [30.7, 1231.0], [30.8, 1237.0], [30.9, 1248.0], [31.0, 1252.0], [31.1, 1259.0], [31.2, 1262.0], [31.3, 1269.0], [31.4, 1279.0], [31.5, 1280.0], [31.6, 1288.0], [31.7, 1288.0], [31.8, 1291.0], [31.9, 1296.0], [32.0, 1306.0], [32.1, 1310.0], [32.2, 1314.0], [32.3, 1324.0], [32.4, 1326.0], [32.5, 1332.0], [32.6, 1337.0], [32.7, 1339.0], [32.8, 1346.0], [32.9, 1351.0], [33.0, 1355.0], [33.1, 1362.0], [33.2, 1367.0], [33.3, 1368.0], [33.4, 1381.0], [33.5, 1384.0], [33.6, 1395.0], [33.7, 1400.0], [33.8, 1408.0], [33.9, 1411.0], [34.0, 1420.0], [34.1, 1432.0], [34.2, 1435.0], [34.3, 1446.0], [34.4, 1452.0], [34.5, 1455.0], [34.6, 1464.0], [34.7, 1472.0], [34.8, 1480.0], [34.9, 1488.0], [35.0, 1490.0], [35.1, 1492.0], [35.2, 1500.0], [35.3, 1504.0], [35.4, 1512.0], [35.5, 1513.0], [35.6, 1520.0], [35.7, 1535.0], [35.8, 1536.0], [35.9, 1538.0], [36.0, 1540.0], [36.1, 1549.0], [36.2, 1551.0], [36.3, 1552.0], [36.4, 1557.0], [36.5, 1562.0], [36.6, 1564.0], [36.7, 1577.0], [36.8, 1582.0], [36.9, 1588.0], [37.0, 1590.0], [37.1, 1598.0], [37.2, 1603.0], [37.3, 1605.0], [37.4, 1608.0], [37.5, 1615.0], [37.6, 1618.0], [37.7, 1622.0], [37.8, 1632.0], [37.9, 1636.0], [38.0, 1637.0], [38.1, 1645.0], [38.2, 1648.0], [38.3, 1655.0], [38.4, 1659.0], [38.5, 1675.0], [38.6, 1677.0], [38.7, 1683.0], [38.8, 1688.0], [38.9, 1693.0], [39.0, 1702.0], [39.1, 1715.0], [39.2, 1725.0], [39.3, 1737.0], [39.4, 1744.0], [39.5, 1749.0], [39.6, 1753.0], [39.7, 1763.0], [39.8, 1769.0], [39.9, 1787.0], [40.0, 1794.0], [40.1, 1804.0], [40.2, 1805.0], [40.3, 1811.0], [40.4, 1814.0], [40.5, 1823.0], [40.6, 1832.0], [40.7, 1835.0], [40.8, 1837.0], [40.9, 1840.0], [41.0, 1845.0], [41.1, 1851.0], [41.2, 1855.0], [41.3, 1865.0], [41.4, 1866.0], [41.5, 1870.0], [41.6, 1873.0], [41.7, 1876.0], [41.8, 1879.0], [41.9, 1884.0], [42.0, 1886.0], [42.1, 1890.0], [42.2, 1893.0], [42.3, 1893.0], [42.4, 1902.0], [42.5, 1912.0], [42.6, 1915.0], [42.7, 1917.0], [42.8, 1921.0], [42.9, 1929.0], [43.0, 1930.0], [43.1, 1940.0], [43.2, 1947.0], [43.3, 1952.0], [43.4, 1953.0], [43.5, 1956.0], [43.6, 1965.0], [43.7, 1975.0], [43.8, 1978.0], [43.9, 1984.0], [44.0, 1988.0], [44.1, 1993.0], [44.2, 2018.0], [44.3, 2023.0], [44.4, 2027.0], [44.5, 2029.0], [44.6, 2035.0], [44.7, 2037.0], [44.8, 2040.0], [44.9, 2046.0], [45.0, 2050.0], [45.1, 2052.0], [45.2, 2056.0], [45.3, 2058.0], [45.4, 2063.0], [45.5, 2066.0], [45.6, 2067.0], [45.7, 2080.0], [45.8, 2083.0], [45.9, 2085.0], [46.0, 2092.0], [46.1, 2092.0], [46.2, 2096.0], [46.3, 2102.0], [46.4, 2108.0], [46.5, 2112.0], [46.6, 2118.0], [46.7, 2121.0], [46.8, 2122.0], [46.9, 2124.0], [47.0, 2126.0], [47.1, 2127.0], [47.2, 2128.0], [47.3, 2129.0], [47.4, 2130.0], [47.5, 2132.0], [47.6, 2135.0], [47.7, 2136.0], [47.8, 2138.0], [47.9, 2139.0], [48.0, 2141.0], [48.1, 2142.0], [48.2, 2144.0], [48.3, 2147.0], [48.4, 2148.0], [48.5, 2149.0], [48.6, 2152.0], [48.7, 2152.0], [48.8, 2154.0], [48.9, 2155.0], [49.0, 2159.0], [49.1, 2161.0], [49.2, 2162.0], [49.3, 2164.0], [49.4, 2165.0], [49.5, 2168.0], [49.6, 2170.0], [49.7, 2171.0], [49.8, 2172.0], [49.9, 2172.0], [50.0, 2174.0], [50.1, 2175.0], [50.2, 2176.0], [50.3, 2179.0], [50.4, 2180.0], [50.5, 2182.0], [50.6, 2182.0], [50.7, 2184.0], [50.8, 2187.0], [50.9, 2187.0], [51.0, 2190.0], [51.1, 2191.0], [51.2, 2192.0], [51.3, 2192.0], [51.4, 2193.0], [51.5, 2194.0], [51.6, 2196.0], [51.7, 2196.0], [51.8, 2196.0], [51.9, 2197.0], [52.0, 2198.0], [52.1, 2199.0], [52.2, 2199.0], [52.3, 2200.0], [52.4, 2202.0], [52.5, 2203.0], [52.6, 2204.0], [52.7, 2205.0], [52.8, 2206.0], [52.9, 2208.0], [53.0, 2210.0], [53.1, 2212.0], [53.2, 2213.0], [53.3, 2213.0], [53.4, 2216.0], [53.5, 2216.0], [53.6, 2216.0], [53.7, 2219.0], [53.8, 2220.0], [53.9, 2222.0], [54.0, 2223.0], [54.1, 2224.0], [54.2, 2224.0], [54.3, 2224.0], [54.4, 2224.0], [54.5, 2226.0], [54.6, 2229.0], [54.7, 2230.0], [54.8, 2232.0], [54.9, 2234.0], [55.0, 2235.0], [55.1, 2236.0], [55.2, 2236.0], [55.3, 2237.0], [55.4, 2239.0], [55.5, 2240.0], [55.6, 2242.0], [55.7, 2243.0], [55.8, 2243.0], [55.9, 2244.0], [56.0, 2244.0], [56.1, 2245.0], [56.2, 2246.0], [56.3, 2246.0], [56.4, 2248.0], [56.5, 2248.0], [56.6, 2248.0], [56.7, 2250.0], [56.8, 2253.0], [56.9, 2254.0], [57.0, 2256.0], [57.1, 2256.0], [57.2, 2257.0], [57.3, 2260.0], [57.4, 2261.0], [57.5, 2263.0], [57.6, 2264.0], [57.7, 2267.0], [57.8, 2270.0], [57.9, 2270.0], [58.0, 2271.0], [58.1, 2273.0], [58.2, 2276.0], [58.3, 2276.0], [58.4, 2276.0], [58.5, 2277.0], [58.6, 2278.0], [58.7, 2280.0], [58.8, 2280.0], [58.9, 2280.0], [59.0, 2281.0], [59.1, 2282.0], [59.2, 2283.0], [59.3, 2284.0], [59.4, 2284.0], [59.5, 2287.0], [59.6, 2288.0], [59.7, 2288.0], [59.8, 2288.0], [59.9, 2289.0], [60.0, 2291.0], [60.1, 2294.0], [60.2, 2296.0], [60.3, 2297.0], [60.4, 2297.0], [60.5, 2298.0], [60.6, 2298.0], [60.7, 2299.0], [60.8, 2302.0], [60.9, 2304.0], [61.0, 2304.0], [61.1, 2305.0], [61.2, 2306.0], [61.3, 2307.0], [61.4, 2308.0], [61.5, 2309.0], [61.6, 2310.0], [61.7, 2310.0], [61.8, 2311.0], [61.9, 2312.0], [62.0, 2312.0], [62.1, 2314.0], [62.2, 2315.0], [62.3, 2316.0], [62.4, 2317.0], [62.5, 2317.0], [62.6, 2318.0], [62.7, 2320.0], [62.8, 2321.0], [62.9, 2322.0], [63.0, 2322.0], [63.1, 2324.0], [63.2, 2325.0], [63.3, 2328.0], [63.4, 2328.0], [63.5, 2329.0], [63.6, 2332.0], [63.7, 2332.0], [63.8, 2333.0], [63.9, 2336.0], [64.0, 2336.0], [64.1, 2337.0], [64.2, 2339.0], [64.3, 2339.0], [64.4, 2340.0], [64.5, 2342.0], [64.6, 2342.0], [64.7, 2344.0], [64.8, 2345.0], [64.9, 2345.0], [65.0, 2346.0], [65.1, 2348.0], [65.2, 2348.0], [65.3, 2349.0], [65.4, 2350.0], [65.5, 2350.0], [65.6, 2351.0], [65.7, 2353.0], [65.8, 2354.0], [65.9, 2354.0], [66.0, 2355.0], [66.1, 2355.0], [66.2, 2356.0], [66.3, 2357.0], [66.4, 2359.0], [66.5, 2360.0], [66.6, 2360.0], [66.7, 2360.0], [66.8, 2363.0], [66.9, 2363.0], [67.0, 2364.0], [67.1, 2364.0], [67.2, 2366.0], [67.3, 2367.0], [67.4, 2368.0], [67.5, 2370.0], [67.6, 2372.0], [67.7, 2373.0], [67.8, 2374.0], [67.9, 2375.0], [68.0, 2376.0], [68.1, 2377.0], [68.2, 2378.0], [68.3, 2379.0], [68.4, 2381.0], [68.5, 2382.0], [68.6, 2384.0], [68.7, 2384.0], [68.8, 2388.0], [68.9, 2388.0], [69.0, 2388.0], [69.1, 2390.0], [69.2, 2392.0], [69.3, 2392.0], [69.4, 2393.0], [69.5, 2393.0], [69.6, 2395.0], [69.7, 2396.0], [69.8, 2397.0], [69.9, 2398.0], [70.0, 2398.0], [70.1, 2400.0], [70.2, 2400.0], [70.3, 2401.0], [70.4, 2403.0], [70.5, 2404.0], [70.6, 2405.0], [70.7, 2406.0], [70.8, 2407.0], [70.9, 2409.0], [71.0, 2410.0], [71.1, 2411.0], [71.2, 2412.0], [71.3, 2413.0], [71.4, 2414.0], [71.5, 2414.0], [71.6, 2414.0], [71.7, 2416.0], [71.8, 2416.0], [71.9, 2417.0], [72.0, 2418.0], [72.1, 2418.0], [72.2, 2420.0], [72.3, 2420.0], [72.4, 2420.0], [72.5, 2420.0], [72.6, 2422.0], [72.7, 2423.0], [72.8, 2424.0], [72.9, 2425.0], [73.0, 2426.0], [73.1, 2428.0], [73.2, 2428.0], [73.3, 2429.0], [73.4, 2430.0], [73.5, 2430.0], [73.6, 2431.0], [73.7, 2431.0], [73.8, 2432.0], [73.9, 2432.0], [74.0, 2434.0], [74.1, 2434.0], [74.2, 2436.0], [74.3, 2436.0], [74.4, 2438.0], [74.5, 2440.0], [74.6, 2440.0], [74.7, 2440.0], [74.8, 2442.0], [74.9, 2443.0], [75.0, 2444.0], [75.1, 2444.0], [75.2, 2446.0], [75.3, 2447.0], [75.4, 2447.0], [75.5, 2449.0], [75.6, 2449.0], [75.7, 2450.0], [75.8, 2451.0], [75.9, 2452.0], [76.0, 2452.0], [76.1, 2452.0], [76.2, 2453.0], [76.3, 2454.0], [76.4, 2455.0], [76.5, 2456.0], [76.6, 2458.0], [76.7, 2459.0], [76.8, 2459.0], [76.9, 2460.0], [77.0, 2460.0], [77.1, 2462.0], [77.2, 2462.0], [77.3, 2464.0], [77.4, 2464.0], [77.5, 2465.0], [77.6, 2466.0], [77.7, 2467.0], [77.8, 2467.0], [77.9, 2470.0], [78.0, 2470.0], [78.1, 2472.0], [78.2, 2473.0], [78.3, 2475.0], [78.4, 2476.0], [78.5, 2477.0], [78.6, 2477.0], [78.7, 2477.0], [78.8, 2478.0], [78.9, 2479.0], [79.0, 2479.0], [79.1, 2481.0], [79.2, 2482.0], [79.3, 2482.0], [79.4, 2484.0], [79.5, 2484.0], [79.6, 2486.0], [79.7, 2487.0], [79.8, 2488.0], [79.9, 2489.0], [80.0, 2489.0], [80.1, 2489.0], [80.2, 2492.0], [80.3, 2492.0], [80.4, 2497.0], [80.5, 2498.0], [80.6, 2499.0], [80.7, 2500.0], [80.8, 2500.0], [80.9, 2501.0], [81.0, 2502.0], [81.1, 2504.0], [81.2, 2505.0], [81.3, 2508.0], [81.4, 2509.0], [81.5, 2510.0], [81.6, 2512.0], [81.7, 2513.0], [81.8, 2514.0], [81.9, 2517.0], [82.0, 2518.0], [82.1, 2519.0], [82.2, 2520.0], [82.3, 2522.0], [82.4, 2525.0], [82.5, 2526.0], [82.6, 2527.0], [82.7, 2527.0], [82.8, 2528.0], [82.9, 2528.0], [83.0, 2528.0], [83.1, 2529.0], [83.2, 2532.0], [83.3, 2532.0], [83.4, 2535.0], [83.5, 2536.0], [83.6, 2537.0], [83.7, 2539.0], [83.8, 2540.0], [83.9, 2541.0], [84.0, 2543.0], [84.1, 2543.0], [84.2, 2544.0], [84.3, 2545.0], [84.4, 2548.0], [84.5, 2550.0], [84.6, 2552.0], [84.7, 2554.0], [84.8, 2556.0], [84.9, 2557.0], [85.0, 2559.0], [85.1, 2560.0], [85.2, 2561.0], [85.3, 2563.0], [85.4, 2564.0], [85.5, 2564.0], [85.6, 2565.0], [85.7, 2568.0], [85.8, 2568.0], [85.9, 2569.0], [86.0, 2573.0], [86.1, 2574.0], [86.2, 2576.0], [86.3, 2576.0], [86.4, 2577.0], [86.5, 2577.0], [86.6, 2578.0], [86.7, 2578.0], [86.8, 2580.0], [86.9, 2580.0], [87.0, 2580.0], [87.1, 2582.0], [87.2, 2583.0], [87.3, 2584.0], [87.4, 2586.0], [87.5, 2587.0], [87.6, 2589.0], [87.7, 2590.0], [87.8, 2592.0], [87.9, 2595.0], [88.0, 2596.0], [88.1, 2597.0], [88.2, 2599.0], [88.3, 2599.0], [88.4, 2600.0], [88.5, 2600.0], [88.6, 2602.0], [88.7, 2603.0], [88.8, 2606.0], [88.9, 2609.0], [89.0, 2611.0], [89.1, 2613.0], [89.2, 2614.0], [89.3, 2618.0], [89.4, 2620.0], [89.5, 2622.0], [89.6, 2625.0], [89.7, 2628.0], [89.8, 2629.0], [89.9, 2630.0], [90.0, 2631.0], [90.1, 2633.0], [90.2, 2635.0], [90.3, 2636.0], [90.4, 2638.0], [90.5, 2638.0], [90.6, 2640.0], [90.7, 2642.0], [90.8, 2643.0], [90.9, 2645.0], [91.0, 2647.0], [91.1, 2649.0], [91.2, 2651.0], [91.3, 2652.0], [91.4, 2654.0], [91.5, 2655.0], [91.6, 2657.0], [91.7, 2660.0], [91.8, 2664.0], [91.9, 2664.0], [92.0, 2666.0], [92.1, 2667.0], [92.2, 2672.0], [92.3, 2672.0], [92.4, 2676.0], [92.5, 2679.0], [92.6, 2680.0], [92.7, 2682.0], [92.8, 2685.0], [92.9, 2686.0], [93.0, 2688.0], [93.1, 2688.0], [93.2, 2690.0], [93.3, 2695.0], [93.4, 2696.0], [93.5, 2701.0], [93.6, 2704.0], [93.7, 2706.0], [93.8, 2710.0], [93.9, 2712.0], [94.0, 2713.0], [94.1, 2715.0], [94.2, 2717.0], [94.3, 2722.0], [94.4, 2724.0], [94.5, 2731.0], [94.6, 2734.0], [94.7, 2736.0], [94.8, 2736.0], [94.9, 2739.0], [95.0, 2740.0], [95.1, 2742.0], [95.2, 2743.0], [95.3, 2744.0], [95.4, 2748.0], [95.5, 2751.0], [95.6, 2756.0], [95.7, 2759.0], [95.8, 2765.0], [95.9, 2767.0], [96.0, 2777.0], [96.1, 2789.0], [96.2, 2792.0], [96.3, 2793.0], [96.4, 2796.0], [96.5, 2800.0], [96.6, 2806.0], [96.7, 2808.0], [96.8, 2818.0], [96.9, 2832.0], [97.0, 2836.0], [97.1, 2840.0], [97.2, 2848.0], [97.3, 2862.0], [97.4, 2873.0], [97.5, 2883.0], [97.6, 2891.0], [97.7, 2900.0], [97.8, 2917.0], [97.9, 2928.0], [98.0, 2940.0], [98.1, 2945.0], [98.2, 2954.0], [98.3, 2972.0], [98.4, 2987.0], [98.5, 2996.0], [98.6, 3028.0], [98.7, 3381.0], [98.8, 3557.0], [98.9, 3767.0], [99.0, 4081.0], [99.1, 4256.0], [99.2, 4426.0], [99.3, 4468.0], [99.4, 4554.0], [99.5, 4612.0], [99.6, 4681.0], [99.7, 4782.0], [99.8, 4828.0], [99.9, 4886.0], [100.0, 5056.0]], "isOverall": false, "label": "/user/search/", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 276.0, "series": [{"data": [[0.0, 46.0], [600.0, 95.0], [700.0, 55.0], [800.0, 61.0], [900.0, 55.0], [1000.0, 59.0], [1100.0, 34.0], [1200.0, 52.0], [1300.0, 45.0], [1400.0, 40.0], [1500.0, 51.0], [100.0, 78.0], [1600.0, 48.0], [1700.0, 28.0], [1800.0, 59.0], [1900.0, 49.0], [2000.0, 54.0], [2100.0, 155.0], [2200.0, 223.0], [2300.0, 244.0], [2400.0, 276.0], [2500.0, 201.0], [2600.0, 132.0], [2700.0, 80.0], [2800.0, 31.0], [2900.0, 22.0], [3000.0, 5.0], [200.0, 76.0], [3300.0, 1.0], [3500.0, 3.0], [3600.0, 1.0], [3700.0, 1.0], [4000.0, 2.0], [4200.0, 3.0], [4100.0, 1.0], [4400.0, 4.0], [4500.0, 3.0], [4600.0, 5.0], [300.0, 69.0], [4800.0, 5.0], [4700.0, 3.0], [4900.0, 1.0], [5000.0, 1.0], [400.0, 88.0], [500.0, 66.0]], "isOverall": false, "label": "/user/search/", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 5000.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 360.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 1691.0, "series": [{"data": [[0.0, 360.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 560.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 1691.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 67.0352220520674, "minX": 1.78500606E12, "maxY": 92.41257668711658, "series": [{"data": [[1.78500612E12, 92.41257668711658], [1.78500606E12, 67.0352220520674]], "isOverall": false, "label": "otus", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.78500612E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 237.8, "minX": 1.0, "maxY": 2498.230769230769, "series": [{"data": [[2.0, 298.66666666666663], [3.0, 256.1666666666667], [4.0, 237.8], [5.0, 290.61538461538464], [6.0, 266.7142857142857], [7.0, 292.5333333333333], [8.0, 290.73333333333335], [9.0, 353.69230769230774], [10.0, 345.92857142857144], [11.0, 371.1333333333333], [12.0, 396.5333333333333], [13.0, 405.1333333333333], [14.0, 498.66666666666663], [15.0, 436.10526315789474], [16.0, 471.1333333333334], [17.0, 465.5714285714286], [18.0, 500.38461538461536], [19.0, 606.0769230769231], [20.0, 577.1818181818181], [21.0, 552.1578947368421], [22.0, 621.5384615384617], [23.0, 615.6], [24.0, 621.0], [25.0, 665.8000000000001], [26.0, 665.2857142857142], [27.0, 724.0], [28.0, 787.5], [29.0, 681.6428571428571], [30.0, 684.8823529411766], [31.0, 706.7333333333333], [32.0, 840.1176470588235], [33.0, 688.9333333333334], [34.0, 776.0666666666667], [35.0, 812.0], [36.0, 703.1333333333332], [37.0, 926.0], [38.0, 866.2142857142857], [39.0, 734.8125], [40.0, 1062.923076923077], [41.0, 906.3157894736842], [42.0, 925.8461538461539], [43.0, 1038.0], [44.0, 863.0], [45.0, 1083.8666666666666], [46.0, 908.4285714285716], [47.0, 1130.5], [48.0, 1073.0], [49.0, 1007.5714285714287], [50.0, 1094.5], [51.0, 1126.5625], [52.0, 1180.9], [53.0, 1205.470588235294], [54.0, 1116.142857142857], [55.0, 1205.6428571428573], [56.0, 1217.7857142857142], [57.0, 1300.0], [58.0, 1336.9166666666667], [59.0, 1383.076923076923], [60.0, 1315.0833333333333], [61.0, 1295.071428571429], [62.0, 1450.625], [63.0, 1467.0], [64.0, 1665.235294117647], [65.0, 1481.0], [66.0, 1348.8125], [67.0, 1520.7333333333331], [68.0, 1522.7499999999998], [69.0, 1519.7692307692307], [70.0, 1636.3636363636363], [71.0, 1741.3076923076922], [72.0, 1749.2], [73.0, 1637.769230769231], [74.0, 1915.2142857142858], [75.0, 1643.153846153846], [76.0, 1798.3846153846152], [77.0, 1738.7857142857142], [78.0, 1873.357142857143], [79.0, 1736.4], [80.0, 1757.4], [81.0, 1855.9090909090908], [82.0, 1890.5000000000002], [83.0, 1971.1999999999998], [84.0, 1905.1666666666667], [85.0, 2124.2307692307695], [86.0, 2136.235294117647], [87.0, 2084.2], [88.0, 1954.8749999999998], [89.0, 2068.071428571429], [90.0, 2231.625], [91.0, 1872.1176470588234], [92.0, 1948.0769230769229], [93.0, 2181.153846153846], [94.0, 2145.0769230769233], [95.0, 2150.4374999999995], [96.0, 2302.3333333333335], [97.0, 2231.8333333333335], [98.0, 2498.230769230769], [99.0, 2120.071428571428], [100.0, 2452.0454545454513], [1.0, 601.75]], "isOverall": false, "label": "/user/search/", "isController": false}, {"data": [[73.37227116047498, 1774.0245116813487]], "isOverall": false, "label": "/user/search/-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 6802.533333333334, "minX": 1.78500606E12, "maxY": 40355.4, "series": [{"data": [[1.78500612E12, 13431.2], [1.78500606E12, 40355.4]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.78500612E12, 6802.533333333334], [1.78500606E12, 20438.9]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.78500612E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 1569.2281776416535, "minX": 1.78500606E12, "maxY": 2389.355828220856, "series": [{"data": [[1.78500612E12, 2389.355828220856], [1.78500606E12, 1569.2281776416535]], "isOverall": false, "label": "/user/search/", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.78500612E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 1569.1960183767237, "minX": 1.78500606E12, "maxY": 2389.3435582822067, "series": [{"data": [[1.78500612E12, 2389.3435582822067], [1.78500606E12, 1569.1960183767237]], "isOverall": false, "label": "/user/search/", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.78500612E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.78500606E12, "maxY": 0.08882082695252688, "series": [{"data": [[1.78500612E12, 0.0], [1.78500606E12, 0.08882082695252688]], "isOverall": false, "label": "/user/search/", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.78500612E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 60.0, "minX": 1.78500606E12, "maxY": 5056.0, "series": [{"data": [[1.78500612E12, 4762.0], [1.78500606E12, 5056.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.78500612E12, 2591.7], [1.78500606E12, 2646.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.78500612E12, 4445.740000000002], [1.78500606E12, 3567.4000000000024]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.78500612E12, 2674.75], [1.78500606E12, 2763.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.78500612E12, 215.0], [1.78500606E12, 60.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.78500612E12, 2373.5], [1.78500606E12, 1636.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.78500612E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 66.0, "minX": 17.0, "maxY": 2767.0, "series": [{"data": [[33.0, 2767.0], [34.0, 2599.5], [36.0, 1855.0], [37.0, 2641.0], [39.0, 2388.0], [38.0, 2436.5], [41.0, 2126.0], [40.0, 2430.5], [43.0, 2388.5], [42.0, 1927.5], [44.0, 1025.0], [45.0, 2198.0], [47.0, 351.0], [46.0, 1404.5], [49.0, 858.5], [50.0, 540.0], [51.0, 615.0], [17.0, 2255.0], [25.0, 66.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 51.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 66.0, "minX": 17.0, "maxY": 2767.0, "series": [{"data": [[33.0, 2767.0], [34.0, 2599.5], [36.0, 1855.0], [37.0, 2641.0], [39.0, 2388.0], [38.0, 2436.5], [41.0, 2126.0], [40.0, 2430.5], [43.0, 2388.5], [42.0, 1927.5], [44.0, 1025.0], [45.0, 2198.0], [47.0, 351.0], [46.0, 1404.5], [49.0, 858.5], [50.0, 540.0], [51.0, 615.0], [17.0, 2255.0], [25.0, 66.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 51.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 9.2, "minX": 1.78500606E12, "maxY": 34.31666666666667, "series": [{"data": [[1.78500612E12, 9.2], [1.78500606E12, 34.31666666666667]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.78500612E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 10.866666666666667, "minX": 1.78500606E12, "maxY": 32.65, "series": [{"data": [[1.78500612E12, 10.866666666666667], [1.78500606E12, 32.65]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.78500612E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 10.866666666666667, "minX": 1.78500606E12, "maxY": 32.65, "series": [{"data": [[1.78500612E12, 10.866666666666667], [1.78500606E12, 32.65]], "isOverall": false, "label": "/user/search/-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.78500612E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 10.866666666666667, "minX": 1.78500606E12, "maxY": 32.65, "series": [{"data": [[1.78500612E12, 10.866666666666667], [1.78500606E12, 32.65]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.78500612E12, "title": "Total Transactions Per Second"}},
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

