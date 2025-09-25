import { StyleSheet, Text, View, Image, ScrollView} from 'react-native';

const Professor = props => {
  const randomNumber = Math.floor(Math.random()* 100 +  50);
  return(
    <View style = {styles.profContainer}>
      <Image
        style = {styles.profImage}
        source= {{
          uri: `https://picsum.photos/${randomNumber}`, 
          width:100, 
          height: 100}}
      />
      <Text> Hello, i am {props.name} </Text>
    </View>

  );
}



export default App = () => {
  return (
    <ScrollView>
    
      <Professor name="Mario" />
      <Professor name="Edgar" />
      <Professor name="Armando" />
      <Professor name="Mario" />
      <Professor name="Edgar" />
      <Professor name="Armando" />
      <Professor name="Mario" />
      <Professor name="Edgar" />
    </ScrollView>
    

  );
}


const styles = StyleSheet.create({
  profContainer: {
    flexDirection: 'row', 
    padding: 10,
    margin: 10,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.5,
    shadowRadius: 5,

  },
  profImage: {
    width:50,
    height:50, 
    borderRadius: 25

  }
})