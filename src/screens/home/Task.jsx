import React, { useEffect, useState } from 'react';
import { getGoogleTasks } from '../../models/ApiService';
import { FlatList, Text, Image, View, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigate } from "react-router-dom";
import Utils from '../../utils/Utils';
import { TaskStatus } from '../../utils/AppConstants';



const Task = () => {
    const navigate = useNavigate();
    const utils = new Utils();
    const [googleTasks, setGoogleTasks] = useState([]);
    const [tasksError, setTasksError] = useState(null);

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
    }, []);

    const taskList = googleTasks.filter((taskVar) => !utils.isOverdue(taskVar.dueDate) || taskVar.status === TaskStatus.COMPLETED);
    const overdueTasks = googleTasks.filter((taskVar) => utils.isOverdue(taskVar.dueDate) && taskVar.status !== TaskStatus.COMPLETED);

    if (tasksError) {
        return (
            <View style={styles.mainContainer}>
                <Text style={{ color: 'red', padding: 20 }}>
                    {`Failed to load tasks: ${tasksError && (tasksError.message ? tasksError.message : String(tasksError))}`}
                </Text>
            </View>
        );
    }

    // Handle Learning click
    const handleItemClick = (item, index) => {
        //navigate("/taskdetails")
        navigate(`/taskdetails/${item.id}`);
    };

    const renderItem = ({ item, index }) => {
        // Get the color and title based on the `status`
        const statusTextColor = utils.getStatusTextColor(item.status);
        const statusText = utils.getTaskStatusText(item.status);
        const priorityTextColor = utils.getPriorityTextColor(item.priority)

        return (
            <View style={styles.itemContainer}>
                <TouchableOpacity
                    onPress={() => handleItemClick(item, index)}
                    style={styles.rowContainer}>
                    <View style={{
                        flex: 1,
                        flexDirection: 'column',
                        gap: 5,
                    }}>
                        <View style={styles.rowContainer}>
                            <Text style={styles.titleSmallStatus}>#TK{item.id}</Text>
                            <Text style={[styles.titleSmallStatus, { flex: 1, marginStart: 24 }]}>Due: {item.dueDate}</Text>
                            <View style={[styles.itemContainerWithBg, { marginEnd: 8 }]} >
                                <Text style={[styles.titleSmallStatus, { color: priorityTextColor }]}>
                                    {utils.getPriorityText(item.priority)}
                                </Text>
                            </View>
                        </View>
                        <Text style={[styles.title, { marginTop: 5 }]}>{item.title}</Text>
                        <Text style={[styles.titleSmallStatus, { color: statusTextColor }]}>{statusText}</Text>
                    </View>

                    {/* {
                        item.taskPriority == 1 && (
                            <Image
                                source={require('../../assets/images/home/icon_urgent_task.png')}
                                style={styles.iconSmallest}
                            />
                        )
                    } */}

                    <Image
                        source={require('../../assets/images/home/icon_arrow.png')}
                        style={styles.iconSmallest}
                    />
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.mainContainer}>
            <View style={[styles.rowHeader, { padding: 16, marginTop: 16, marginBottom: 16 }]}>
                <Text style={[styles.title500, { flex: 1 }]}>
                    Assigned Task
                </Text>
                <TouchableOpacity>
                    <Image
                        source={require('../../assets/images/home/icon_filter.png')}
                        style={styles.iconSmallest}
                    />
                </TouchableOpacity>
            </View>
            <FlatList
                data={taskList}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
            />
            <View style={[styles.rowHeader, { padding: 16, marginTop: 16, marginBottom: 16 }]}>
                <Text style={styles.title500}>
                    Over due Task
                </Text>
            </View>
            <FlatList
                data={overdueTasks}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 0,
        margin: 0
    },
    card: {
        padding: 16,
        marginVertical: 8,
        marginHorizontal: 8,
        backgroundColor: '#fff',
        borderRadius: 4,
        elevation: 2, // Android shadow
        shadowColor: '#000', // iOS shadow
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.3,
        shadowRadius: 1,
    },
    rowContainer: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    rowHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5'
    },
    itemContainer: {
        padding: 16,
        borderBottomWidth: 0.5,
        borderBottomColor: '#E0E0E0',
    },
    itemContainerWithBg: {
        backgroundColor: '#FDF3F4', // Background color applied to the wrapper
        paddingTop: 4,
        paddingBottom: 4,
        paddingStart: 8,
        paddingEnd: 8,
        borderRadius: 5, // Optional: Add rounded corners to the background
    },
    title: {
        fontSize: 16,
        fontWeight: '400',
    },
    title500: {
        fontSize: 16,
        fontWeight: '500',
        color: '#242424'
    },
    titleSmall: {
        fontSize: 14,
        fontWeight: '500'
    },
    titleSmall600: {
        fontSize: 14,
        fontWeight: '600',
        textAlign: 'right'
    },
    titleSmallStatus: {
        color: '#616161',
        fontSize: 14,
        fontWeight: '400',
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
        height: 24
    }
});

export default Task;
