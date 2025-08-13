import React, {Component} from 'react';
import { Text, View, TouchableWithoutFeedback, BackHandler } from 'react-native';

import { createStackNavigator } from '@react-navigation/stack';

import EventDetailIndex from '../app/event-detail/[id]';


export default class RoutesEventDetail extends Component {

	render(){
		const EventDetailStack = createStackNavigator()

		const headerNavBar = {
			title : null,
			headerShown : false,
		}
		return(
			<EventDetailStack.Navigator>

				<EventDetailStack.Screen
					name="EventDetailIndex"
					component={EventDetailIndex}
					options={headerNavBar}/>

			</EventDetailStack.Navigator>
		)
	}
}