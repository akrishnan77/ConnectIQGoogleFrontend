import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, FlatList } from 'react-native';

const Shifts = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const today = new Date();
                // RFC3339 format: YYYY-MM-DDTHH:mm:ssZ (UTC)
                const year = today.getUTCFullYear();
                const month = String(today.getUTCMonth() + 1).padStart(2, '0');
                const day = String(today.getUTCDate()).padStart(2, '0');
                const dateStr = `${year}-${month}-${day}T00:00:00Z`;
                const response = await fetch(`${process.env.REACT_APP_GOOGLE_API_ENDPOINT || 'http://localhost:8000'}/calendar/events?date=${encodeURIComponent(dateStr)}`);

                if (!response.ok) {
                    throw new Error('Failed to fetch calendar events.');
                }

                const data = await response.json();
                setEvents(data.events || []);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    const renderHour = ({ item: hour }) => (
        <View style={styles.hourRow}>
            <Text style={styles.hourText}>{`${hour}:00`}</Text>
            <View style={styles.hourLine} />
        </View>
    );

    const renderEvent = (event) => {
        const start = new Date(event.start.dateTime || event.start.date);
        const end = new Date(event.end.dateTime || event.end.date);
        const top = start.getHours() * 60 + start.getMinutes();
        const height = (end.getTime() - start.getTime()) / (1000 * 60);

        return (
            <View key={event.id} style={[styles.eventBlock, { top, height }]}>
                <Text style={styles.eventTitle}>{event.summary}</Text>
                <Text style={styles.eventTime}>
                    {start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Text>
                {event.location && <Text style={styles.eventLocation}>{event.location}</Text>}
            </View>
        );
    };

    if (loading) {
        return <ActivityIndicator size="large" color="#5B57C7" style={{ marginTop: 20 }} />;
    }

    if (error) {
        return <Text style={styles.errorText}>Error: {error}</Text>;
    }

    const hours = Array.from({ length: 24 }, (_, i) => i);

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.headerTitle}>Today's Shifts</Text>
            <View style={styles.calendarContainer}>
                <FlatList
                    data={hours}
                    renderItem={renderHour}
                    keyExtractor={(item) => item.toString()}
                    scrollEnabled={false}
                />
                {events.map(renderEvent)}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
        padding: 16,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#242424',
        marginBottom: 16,
    },
    calendarContainer: {
        position: 'relative',
        minHeight: 24 * 60, // 24 hours * 60 minutes
    },
    hourRow: {
        flexDirection: 'row',
        height: 60,
        alignItems: 'center',
    },
    hourText: {
        width: 50,
        color: '#616161',
        fontSize: 12,
    },
    hourLine: {
        flex: 1,
        height: 1,
        backgroundColor: '#E0E0E0',
    },
    eventBlock: {
        position: 'absolute',
        left: 60,
        right: 0,
        backgroundColor: '#5B57C7',
        padding: 8,
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#444791',
    },
    eventTitle: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 14,
    },
    eventTime: {
        color: '#FFFFFF',
        fontSize: 12,
        marginTop: 4,
    },
    eventLocation: {
        color: '#FFFFFF',
        fontSize: 12,
        fontStyle: 'italic',
        marginTop: 4,
    },
    errorText: {
        color: '#C50F1F',
        textAlign: 'center',
        marginTop: 20,
    },
});

export default Shifts;
