import React, { useState, useEffect } from 'react';
import { getGoogleTasks, getCalendarEvents } from '../../models/ApiService';
import { ScrollView, StyleSheet, View, Text, Image, Alert, TouchableOpacity, Linking } from 'react-native';
import { Dialog, DialogType, DialogFooter, PrimaryButton, DefaultButton } from '@fluentui/react';
import { Card, WorkdayCard, StoreLayoutCard } from "../../components/nrf_app/Card";
import { useNavigate } from "react-router-dom";
import Utils from "../../utils/Utils";
import ShiftIcon from "../../assets/images/home/icon_shift.png"
import WorkdayIcon from "../../assets/images/home/icon_workday.png"
import StoreLayoutImg from "../../assets/images/home/img_store_layout.png"

const Dashboard = ({ changeTab, dashboardModel }) => {
  const navigate = useNavigate();
  const [isDialogVisible, setIsDialogVisible] = useState(false);
  const [isScanClicked, setIsScanClicked] = useState(false);

  // State for Google Tasks and Calendar Events
  const [googleTasks, setGoogleTasks] = useState([]);
  const [calendarEvents, setCalendarEvents] = useState([]);
  const [tasksError, setTasksError] = useState(null);
  const [calendarError, setCalendarError] = useState(null);

  useEffect(() => {
    getGoogleTasks()
      .then(data => {
        setGoogleTasks(Array.isArray(data) ? data : []);
        setTasksError(null);
      })
      .catch(err => {
        setGoogleTasks([]);
        setTasksError(err);
      });
    getCalendarEvents()
      .then(data => {
        setCalendarEvents(Array.isArray(data) ? data : []);
        setCalendarError(null);
      })
      .catch(err => {
        setCalendarEvents([]);
        setCalendarError(err);
      });
  }, []);

  // Example: Use Google Tasks for dashboard
  const taskCount = googleTasks.length;
  const latestTask = googleTasks[0];
  const latestTaskStatus = latestTask ? latestTask.status : '';
  const trainingCount = calendarEvents.length;
  const rewardPoints = 0; // Replace with actual logic if needed

  // Render error messages if API calls fail
  if (tasksError || calendarError) {
    return (
      <View style={styles.container}>
        <Text style={{ color: 'red', padding: 20 }}>
          {tasksError ? `Failed to load tasks: ${tasksError && (tasksError.message ? tasksError.message : String(tasksError))}` : ''}
          {calendarError ? `Failed to load calendar events: ${calendarError && (calendarError.message ? calendarError.message : String(calendarError))}` : ''}
        </Text>
      </View>
    );
  }

  // // Function to handle when the app is paused (backgrounded)
  // function handleVisibilityChange() {
  //   if (document.hidden) {
  //     // App is in the background (paused)
  //     console.log('App is paused (backgrounded)');
  //     // Perform actions like pausing a video, stopping timers, etc.
  //     // Optionally, you can send background data to the server or save the app state.
  //   } else {
  //     // App is in the foreground (active)
  //     console.log(`App is resumed (foreground) ${isScanClicked}`);
  //     // You might want to reload data or restart any paused tasks.
  //     if (isScanClicked) {
  //       openDialog()
  //     }
  //   }
  // }

  // // Register the event listener for visibility change
  // document.addEventListener('visibilitychange', handleVisibilityChange, false);

  const openDialog = () => {
    console.log(`openDialog ${isScanClicked}`);
    if (isScanClicked) {
      setIsDialogVisible(isScanClicked);
    }
  };

  const closeDialog = () => {
    setIsScanClicked(false)
    setIsDialogVisible(false);

    console.log(`closeDialog ${isScanClicked}`);
  };

  const handleTaskPress = () => {
    //console.log('Pressed:');
    //Alert.alert('You pressed');
    changeTab(1);
    //navigate("/training")
    //navigate("/taskdetails")
  };

  const handleTrainingPress = () => {
    changeTab(2);
  };

  const handleWorkdayPress = () => {
    const url = 'https://wd3.myworkday.com/wday/authgwy/harman/login.htmld?returnTo=%2fharman%2fd%2fhome.htmld';
    Linking.openURL(url).catch((err) => console.error('Failed to open URL:', err));
  };

  const handleShiftPress = () => {
    const url = 'msteams://teams.microsoft.com/l/app/42f6c1da-a241-483a-a3cc-4f5be9185951?tenantId=c4a3b92b-74eb-473e-99a1-32d03e0e4632&openInMeeting=true';
    Linking.openURL(url).catch((err) => console.error('Failed to open URL:', err));
  };

  const showAlert = () => {
    console.log('Pressed showAlert');
    Alert.alert(
      'Alert Title', // Title
      'This is an alert message', // Message
      [
        {
          text: 'Cancel',
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
        { text: 'OK', onPress: () => console.log('OK Pressed') },
      ],
      { cancelable: false } // If true, tapping outside the alert won't dismiss it
    );
  };

  const openURL = async () => {
    setIsScanClicked(true)
    const url = 'https://websdk.demos.scandit.com/?_gl=1*1o3c3lj*_gcl_au*MTg5OTE4MzU4LjE3MzE1ODI5NzY.*_ga*NjUxMzIwNDY2LjE3MzE1ODI5NzA.*_ga_TXJZRPJJ0T*MTczMTU4Mjk3MC4xLjEuMTczMTU4MzMzOS41Ni4wLjA.';
    //const url = 'https://play.google.com/store/apps/details?id=com.scandit.retail&hl=en_US';  // Web URL or app's URL scheme
    //const url = 'com.scandit.retail://';
    //const url = 'scandit://';
    //const url = 'youtube://watch?v=J797hPp0uwg';
    Linking.openURL(url).catch((err) => console.error('Failed to open URL:', err));
    // const canOpen = await Linking.canOpenURL(url);

    // if (canOpen) {
    //   Linking.openURL(url);
    // } else {
    //   Linking.openURL('https://www.youtube.com/watch?v=J797hPp0uwg'); // Open in browser if app is not installed
    // }
  };

  const NewLineExample = () => {
    return (
      <View>
        <Text>This is the first line.</Text>
        <Text>This is the second line.</Text>
        <Text>This is the third line.</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Dialog
        hidden={!isDialogVisible}
        onDismiss={closeDialog}
        dialogContentProps={{
          type: DialogType.normal,
          title: 'Scanning Successful',
          subText: <View>
            <Text>1. #1001 Item 1 : $2.19</Text>
            <Text>2. #1002 Item 2 : $3.20</Text>
            <Text>3. #1003 Item 2 : $2.50</Text>
          </View>
        }}
        modalProps={{
          isBlocking: false, // Set to true to block interaction outside the dialog
          styles: {
            main: {
              bottom: 0,
              position: 'fixed',
              left: 0,
              right: 0,
              width: '100%',
              maxWidth: '100%',
              margin: 0,
              borderRadius: '20px 20px 0 0',  // Rounded corners at the top for a "bottom sheet" effect
              padding: '10px',
            }
          }, // Optional: Customize the width of the dialog
        }}
      >
        <DialogFooter>
          {/* <PrimaryButton onClick={closeDialog} text="OK" /> */}
          <DefaultButton onClick={closeDialog} text="Close" />
        </DialogFooter>
      </Dialog>

      <ScrollView>
        
        <View style={{ margin: 5 }}>
          {/* Shift View */}
          <Card>
            <View style={[styles.rowContainer, {
              padding: 16, borderBottomWidth: 1,
              borderBottomColor: '#E0E0E0',
            }]}>
              <Image
                source={ShiftIcon}
                style={styles.iconSmall}
              />
              <Text style={[styles.titleSmall, { color: '#424242' }]}>
                Shift
              </Text>
            </View>

            <Text style={[styles.title, { fontWeight: 500, color: '#424242', paddingStart: 16, paddingTop: 16 }]}>
              Clock In Now
            </Text>
            <Text style={[styles.subTitle, { paddingStart: 16, paddingBottom: 8 }]}>
              First shift -  8:00 AM - 5:00 PM
            </Text>
            <TouchableOpacity style={[styles.buttonWithMargin, { marginStart: 16, marginBottom: 16 }]}
              onPress={handleShiftPress}>
              <Text style={styles.buttonText}>Details</Text>
            </TouchableOpacity>
          </Card>
          {/* Tasks VIew */}
          <Card>
            <View style={[styles.rowContainer, {
              padding: 16, borderBottomWidth: 1,
              borderBottomColor: '#E0E0E0',
            }]}>
              <Image
                source={require('../../assets/images/home/icon_task_list.png')}
                style={styles.iconSmall}
              />
              <Text style={[styles.titleSmall, { color: '#424242' }]}>
                Tasks
              </Text>
              <View style={{ flex: 1 }} >
                <Text style={[styles.titleSmall2, { color: '#424242' }]}>
                  1/{taskCount} Task
                </Text>
              </View>
            </View>
            <View style={[styles.rowContainer, { padding: 16 }]}>
              <Text style={styles.title}>
                {latestTask?.title}
              </Text>
              <View style={{ flex: 1 }} >
                <Text style={styles.titleSmallStatus}>
                  {latestTaskStatus}
                </Text>
              </View>
            </View>
            <TouchableOpacity style={[styles.buttonWithMargin, { marginStart: 16, marginBottom: 16 }]}
              onPress={handleTaskPress}>
              <Text style={styles.buttonText}>View All</Text>
            </TouchableOpacity>
          </Card>

          {/* Training View */}
          <Card>
            <View style={[styles.rowContainer, {
              padding: 16, borderBottomWidth: 1,
              borderBottomColor: '#E0E0E0',
            }]}>
              <Image
                source={require('../../assets/images/home/icon_book.png')}
                style={styles.iconSmall}
              />
              <Text style={[styles.titleSmall, { color: '#424242' }]}>
                Weekly Training
              </Text>
              <View style={{ flex: 1 }} >
                <Text style={[styles.titleSmall2, { color: '#424242' }]}>
                  1/{trainingCount} Training
                </Text>
              </View>
            </View>
            <View style={[styles.rowContainer, { padding: 16 }]}>
              <Image
                source={require('../../assets/images/home/icon_reward.png')}
                style={styles.iconSmallest}
              />
              <Text style={styles.title}>
                Total Reward Points
              </Text>
              <View style={{ flex: 1 }} >
                <Text style={[styles.titleSmall2, { color: '#616161' }]}>
                  {rewardPoints}
                </Text>
              </View>
            </View>
            <TouchableOpacity style={[styles.buttonWithMargin, { marginStart: 16, marginBottom: 16 }]} onPress={handleTrainingPress}>
              <Text style={styles.buttonText}>Go to Training</Text>
            </TouchableOpacity>
          </Card>

          {/* Shift/Workday View */}
          <View style={styles.cardsContainer}>
            <WorkdayCard
              icon={WorkdayIcon}
              title={"Workday"}
              subtitle={"You have a new payslip. Have a look!"}
              onPress={handleWorkdayPress}
            />
            <StoreLayoutCard
              image={StoreLayoutImg}
              onPress={() => { navigate('/map2d') }}
              buttonTitle="View Map"
            />
          </View>

          {/* Store Layout View */}
          {/* <Card style={{ padding: 16 }}>
            <View style={styles.rowContainer}>
              <Image
                source={require('../../assets/images/home/icon_store_map.png')}
                style={styles.iconMedium}
              />
              <Text style={[styles.title, { marginStart: 10 }]}>
                Store Layout
              </Text>
              <View style={{ flex: 1 }} >
                <TouchableOpacity
                  onPress={() => { navigate('/map2d') }}
                  style={[styles.button, { alignSelf: 'flex-end' }]}>
                  <Text style={styles.buttonText}>Map</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Card> */}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  cardsContainer: {
    flexDirection: 'row',       // Align cards horizontally
    justifyContent: 'space-between', // Space between cards
    // Wrap cards to next line if necessary
  },
  taskTitleView: {
    flexDirection: 'row',       // Align cards horizontally
    justifyContent: 'space-between', // Space between cards
    // Wrap cards to next line if necessary
  },
  title: {
    fontSize: 16,
    fontWeight: '400',
  },
  titleSmall: {
    fontSize: 14,
    fontWeight: '500'
  },
  titleSmall2: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'right'
  },
  titleSmallStatus: {
    color: '#BC4B09',
    fontSize: 14,
    fontWeight: '400',
    textAlign: 'right'
  },
  iconMedium: {
    width: 40, // Adjust icon size as needed
    height: 40,
    marginEnd: 8,
  },
  iconSmall: {
    width: 32, // Adjust icon size as needed
    height: 32,
    marginEnd: 8
  },
  iconSmallest: {
    width: 24, // Adjust icon size as needed
    height: 24,
    marginEnd: 8
  },
  button: {
    //backgroundColor: '#007BFF', // Button background color
    borderWidth: 1.5, // Sets border thickness
    borderColor: '#5B57C7', // Border color
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 4, // Adjust this value for more or less rounding
    alignSelf: 'flex-start', // Align to the start of the card
  },
  buttonWithMargin: {
    //backgroundColor: '#007BFF', // Button background color
    borderWidth: 1.5, // Sets border thickness
    borderColor: '#5B57C7', // Border color
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 4, // Adjust this value for more or less rounding
    alignSelf: 'flex-start', // Align to the start of the card
    marginTop: 16, // Add some space above the button
  },
  buttonText: {
    color: '#5B57C7', // Text color
    fontSize: 14,
    fontWeight: '500'
  }
});

export default Dashboard;
