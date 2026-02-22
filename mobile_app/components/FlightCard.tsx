import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { Plane, Info, AlertTriangle, CloudSun, DollarSign, Accessibility } from 'lucide-react-native';
import { COLORS } from '../constants/Config';

interface FlightProps {
    flight: any;
    explanation: string;
}

export default function FlightCard({ flight, explanation }: FlightProps) {
    const [expanded, setExpanded] = useState(false);
    const [animation] = useState(new Animated.Value(0));

    const toggleExpand = () => {
        const toValue = expanded ? 0 : 1;
        setExpanded(!expanded);
        Animated.spring(animation, {
            toValue,
            useNativeDriver: false,
        }).start();
    };

    const heightInterpolate = animation.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 150], // Adjust based on content
    });

    const getRiskColor = (risk: string) => {
        if (risk === 'High') return COLORS.error;
        if (risk === 'Medium') return COLORS.accent;
        return COLORS.success;
    };

    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <View style={styles.flightIdContainer}>
                    <Plane size={20} color={COLORS.primary} />
                    <Text style={styles.flightId}>{flight.flight_id}</Text>
                </View>
                <Text style={styles.price}>₹{flight.price}</Text>
            </View>

            <View style={styles.routeContainer}>
                <View>
                    <Text style={styles.cityText}>{flight.source}</Text>
                    <Text style={styles.timeText}>{flight.departure_time || 'N/A'}</Text>
                </View>
                <View style={styles.arrowContainer}>
                    <View style={styles.line} />
                    <Plane size={16} color={COLORS.textSecondary} style={{ marginHorizontal: 8 }} />
                    <View style={styles.line} />
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.cityText}>{flight.destination}</Text>
                    <Text style={styles.timeText}>{flight.arrival_time || 'N/A'}</Text>
                </View>
            </View>

            <View style={styles.badgeContainer}>
                <View style={[styles.badge, { backgroundColor: getRiskColor(flight.weather_risk) + '20' }]}>
                    <CloudSun size={14} color={getRiskColor(flight.weather_risk)} />
                    <Text style={[styles.badgeText, { color: getRiskColor(flight.weather_risk) }]}>
                        Weather: {flight.weather_risk}
                    </Text>
                </View>
                <View style={[styles.badge, { backgroundColor: getRiskColor(flight.delay_risk) + '20' }]}>
                    <AlertTriangle size={14} color={getRiskColor(flight.delay_risk)} />
                    <Text style={[styles.badgeText, { color: getRiskColor(flight.delay_risk) }]}>
                        Delay: {flight.delay_risk}
                    </Text>
                </View>
                {flight.mobility_friendly && (
                    <View style={[styles.badge, { backgroundColor: COLORS.success + '20' }]}>
                        <Accessibility size={14} color={COLORS.success} />
                        <Text style={[styles.badgeText, { color: COLORS.success }]}>Mobility Friendly</Text>
                    </View>
                )}
            </View>

            <TouchableOpacity style={styles.whyButton} onPress={toggleExpand}>
                <Info size={16} color={COLORS.primary} />
                <Text style={styles.whyButtonText}>Why this flight?</Text>
            </TouchableOpacity>

            <Animated.View style={[styles.explanationContainer, { height: heightInterpolate, opacity: animation }]}>
                <Text style={styles.explanationText}>{explanation}</Text>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.card,
        borderRadius: 16,
        padding: 16,
        marginVertical: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    flightIdContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    flightId: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.text,
        marginLeft: 8,
    },
    price: {
        fontSize: 20,
        fontWeight: '800',
        color: COLORS.primary,
    },
    routeContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    cityText: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.text,
    },
    timeText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    arrowContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 10,
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: '#e2e8f0',
    },
    badgeContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 16,
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        gap: 4,
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '600',
    },
    whyButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        borderTopWidth: 1,
        borderTopColor: '#f1f5f9',
        gap: 8,
    },
    whyButtonText: {
        color: COLORS.primary,
        fontWeight: '600',
        fontSize: 14,
    },
    explanationContainer: {
        overflow: 'hidden',
        backgroundColor: '#f8fafc',
        borderRadius: 8,
        marginTop: 8,
    },
    explanationText: {
        padding: 12,
        fontSize: 13,
        color: COLORS.textSecondary,
        lineHeight: 18,
        fontStyle: 'italic',
    },
});
