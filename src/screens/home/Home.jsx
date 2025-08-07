import React from "react";
import {
    View, Text, StyleSheet, Image, ScrollView, useWindowDimensions, Dimensions,
    ActivityIndicator, TouchableOpacity, SafeAreaView
} from "react-native";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { TabView, TabBar, SceneMap } from "react-native-tab-view";
import Dashboard from "./Dashboard";
import DashboardEx from "./executive/DashboardEx";
// import Learning from "./Learning";
// import LearningEx from "./executive/LearningEx"
import Task from "./Task";
import TaskEx from "./executive/TaskEx";
import Shifts from "./Shifts"; // Import the new Shifts component
import { getDashboardDetails } from "../../models/ApiService"
import { HomeTabs, UserRole } from "../../utils/AppConstants";
import { FloatingButtonAdd } from "../../components/nrf_app/FloatingButton";
import { getCurrentTabIndex, getJsonData, getReloadDashboardData, KEY, saveJsonData, setCurrentTabIndex, setReloadDashboardData } from "../../utils/LocalStorage";

// First screen component
function Home() {
    const layout = useWindowDimensions();
    const [dashboardData, setDashboardData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [index, setIndex] = useState(getCurrentTabIndex());
    const [activeTab, setActiveTab] = useState(getCurrentTabIndex());
    const [showFloatingButton, setShowFloatingButton] = useState(false); // State to control button visibility
    const [routes] = useState([
        { key: "first", title: "Dashboard" },
        { key: "second", title: "Task" },
        { key: "third", title: "Shifts" }, // Replaces Learning
    ]);

    // const [hideToolbar, setHideToolbar] = useState(false);
    // const lastScrollY = useRef(0);  // Keeps track of the last scroll position 
    // const handleScroll = (event) => {
    //     const currentScrollY = event.nativeEvent.contentOffset.y;
    //     if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
    //         setHideToolbar(true);
    //     } else {
    //         setHideToolbar(false);  // Show toolbar when scrolling up
    //     }
    // };

    useEffect(() => {
        setCurrentTabIndex(activeTab)
    }, [activeTab]);

    // Use static data for dashboard
    useEffect(() => {
        // Import static JSON directly
        const staticDashboardData = require("../../assets/json/DashboardJson.json");
        setDashboardData(staticDashboardData);
        setLoading(false);
        // Debug: log when Home loads
        console.log('Home loaded, dashboardData:', staticDashboardData);
    }, []);


    // // Function to handle when the app is paused (backgrounded)
    // function handleVisibilityChange() {
    //     if (document.hidden) {
    //         // App is in the background (paused)
    //         console.log('App is paused (backgrounded)');
    //         // Perform actions like pausing a video, stopping timers, etc.
    //         // Optionally, you can send background data to the server or save the app state.
    //     } else {
    //         // App is in the foreground (active)
    //         console.log('App is resumed (foreground)');
    //         // You might want to reload data or restart any paused tasks.
    //     }
    // }

    // // Register the event listener for visibility change
    // document.addEventListener('visibilitychange', handleVisibilityChange, false);

    // // Check initial visibility state when the page is loaded
    // if (document.hidden) {
    //     console.log('App started in background');
    // } else {
    //     console.log('App started in foreground');
    // }

    if (loading) {
        return (
            <View style={{
                width: '100%', height: '100%',
                justifyContent: "center", alignItems: "center"
            }}>
                <ActivityIndicator size="large" color="#0000ff" />
            </View>
        );
    }

    if (error) {
        return (
            <View style={{
                width: '100%', height: '100%',
                justifyContent: "center", alignItems: "center"
            }}>
                <Text>{error}</Text>
            </View>
        );
    }

    //const dashboardData = require("../../assets/json/DashboardJson.json"); // Import the JSON file
    //const dashboardDataEx = require("../../assets/json/DashboardJson.json"); // Import the JSON file

    const FirstRoute = ({ changeTab }) => (
        // <View style={{ flex: 1, flexDirection: "column" }}>
        <ScrollView>
            {dashboardData.userRole === UserRole.MANAGER ? (
                <DashboardEx changeTab={changeTab} dashboardModel={dashboardData} />
            ) : (
                <Dashboard changeTab={changeTab} dashboardModel={dashboardData} />
            )}
        </ScrollView>
        // </View>
    );

    const SecondRoute = () => (
        // <View style={{ flex: 1, flexDirection: "column" }}>
        // <ScrollView style={{ padding: 0 }}>
        //{
        dashboardData.userRole === UserRole.MANAGER ? (
            <TaskEx task={dashboardData.task} />
        ) : (
            <Task task={dashboardData.task} />
        )
        //}
        // </ScrollView>
        // </View>
    );

    const ThirdRoute = () => (
        <Shifts />
    );

    const renderScene = SceneMap({
        first: () => <FirstRoute changeTab={changeTab} />,
        second: SecondRoute,
        third: ThirdRoute,
    });

    // Function to change the tab programmatically
    const changeTab = (tabIndex) => {
        console.log(`changeTab called:${tabIndex}`);
        //setIndex(tabIndex);
        if (tabIndex === 1) {
            setActiveTab(HomeTabs.TASK)
        } else if (tabIndex === 2) {
            setActiveTab(HomeTabs.LEARNING)
        }
    };

    return (
        //<SafeAreaView style={{ backgroundColor: '#FFF', width: "100%", height: "100%" }}>
        <SafeAreaView >
            <Toolbar />
            <View style={{ backgroundColor: '#5B57C7' }}>
                <View style={styles.tabBar}>
                    {[HomeTabs.DASHBOARD, HomeTabs.TASK, "Shifts"].map((tab) => (
                        <TouchableOpacity
                            key={tab}
                            style={[styles.tab, activeTab === tab && styles.activeTab]}
                            onPress={() => setActiveTab(tab)}
                        >
                            <Text
                                style={[styles.tabText, activeTab === tab && styles.activeTabText]}
                            >
                                {tab}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
            {activeTab === HomeTabs.DASHBOARD && <FirstRoute changeTab={changeTab} />}
            {activeTab === HomeTabs.TASK && SecondRoute()}
            {activeTab === "Shifts" && ThirdRoute()}
        </SafeAreaView>
    )

    // return (
    //     <View
    //         style={{ flex: 1 }}>
    //         <View
    //             style={{
    //                 flex: 1,
    //                 flexDirection: "column",
    //                 justifyContent: "flex-start",
    //                 alignItems: "stretch",
    //             }}>
    //             <Toolbar />
    //             <TabView
    //                 navigationState={{ index, routes }}
    //                 renderScene={renderScene}
    //                 onIndexChange={setIndex}
    //                 //initialLayout={{ width: layout.width }}
    //                 initialLayout={{ width: Dimensions.get('window').width }}
    //                 swipeEnabled={false}  // Disable gesture swipe
    //                 scrollEnabled={true}  // Enable scrolling for long content
    //                 renderTabBar={(props) => (
    //                     <TabBar
    //                         {...props}
    //                         indicatorStyle={{ backgroundColor: "#FFFFFF" }} // Color of the indicator
    //                         style={{ backgroundColor: "#5B57C7" }} // Tab bar background color
    //                         activeColor="#FFFFFF" // Text color for the active tab
    //                         inactiveColor="#F1F1F1" // Text color for inactive tabs
    //                         renderLabel={({ route, color }) => (
    //                             <Text style={{ color }}>{route.title}</Text>
    //                         )}
    //                     />

    //                     //     <TabBar
    //                     //     {...props}
    //                     //     style={{
    //                     //         backgroundColor: "#616161",
    //                     //         borderRadius: 50,
    //                     //         margin: 16
    //                     //     }} // Tab bar background color
    //                     //     activeTintColor="#000000" // Text color for the active tab
    //                     //     inactiveTintColor="#FFFFFF" // Text color for inactive tabs
    //                     //     renderIndicator={() => null} // Disable the indicator
    //                     //     renderLabel={({ route, color, focused }) => (
    //                     //         <View style={[
    //                     //             // Conditionally apply the styling only if the tab is selected (focused)
    //                     //             focused && {
    //                     //                 flex: 1, // Ensure the view takes up the full available space
    //                     //                 backgroundColor: "#242424", // Background of the label
    //                     //                 justifyContent: "center", // Center content vertically
    //                     //                 alignItems: "center", // Center content horizontally
    //                     //                 paddingHorizontal: 1, // Padding on the left and right
    //                     //                 paddingVertical: 1, // Padding on top and bottom
    //                     //                 borderRadius: 50, // Rounded corners
    //                     //             },
    //                     //             // Full width for selected tab, transparent for unselected tabs
    //                     //             focused && {
    //                     //                 width: width / routes.length, // Full width for selected tab
    //                     //             },
    //                     //         ]}>
    //                     //             <Text style={{ color }}>{route.title}</Text>
    //                     //         </View>
    //                     //     )}
    //                     // />
    //                 )}
    //             />

    //             {/* Show Floating Button only on Task tab */}
    //             {/* {showFloatingButton &&
    //                 <FloatingButtonAdd
    //                 //onPress={handleAddPress}
    //                 />
    //             } */}
    //         </View>
    //     </View>
    // );
}

function Toolbar() {
    const navigate = useNavigate();
    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={() => navigate(-1)}>
                <Image
                    source={require("../../assets/images/home/icon_back_white.png")}
                    style={styles.iconSmallest}
                />
            </TouchableOpacity>
            <View
                style={{
                    flexDirection: "column",
                    alignItems: "flex-start",
                    flex: 1,
                    marginStart: 16
                }}
            >
                <Text style={[styles.title, { fontSize: 20 }]}>Workforce</Text>
                {/* <Text style={{ fontSize: 13, fontWeight: "400", color: "#fff" }}>
                    General Store, Cincinnati
                </Text> */}
            </View>

            {/* Right Side: Home Icon */}

            <TouchableOpacity
                onPress={() => { navigate('/chatBot') }}>
                <Image
                    source={require("../../assets/images/home/icon_bot.png")}
                    style={[styles.iconSmallest, { marginEnd: 16 }]}
                />
            </TouchableOpacity >
            <TouchableOpacity
                onPress={() => { navigate('/notifications') }}>
                <Image
                    source={require("../../assets/images/home/icon_notification.png")}
                    style={styles.iconSmallest}
                />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        paddingVertical: 16,
        backgroundColor: "#5B57C7",
        // transition: 'top 0.3s ease', // Smooth transition
    },
    profilePic: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: 10,
    },
    title: {
        fontSize: 16,
        fontWeight: "500",
        color: '#fff'
    },
    iconSmallest: {
        width: 24, // Adjust icon size as needed
        height: 24
    },

    // Tabbar Styles
    tabBar: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: '#444791',
        borderRadius: 50,
        marginTop: 4,
        marginBottom: 8,
        marginStart: 16,
        marginEnd: 16
    },
    tab: {
        flex: 1,
        paddingVertical: 8,
        borderRadius: 50,
    },
    activeTab: {
        backgroundColor: '#FFF',
    },
    tabText: {
        fontSize: 14,
        color: '#FFF',
        fontWeight: "400",
        textAlign: 'center'
    },
    activeTabText: {
        fontSize: 14,
        color: '#5B57C7',
        fontWeight: "400",
        textAlign: 'center'
    },
});

export default Home;
