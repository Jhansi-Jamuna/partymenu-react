###party menu app


Functional Requirements
Menu Categories


Four meal types must be displayed as selectable tabs:


Starter


Main Course


Dessert


Classic


Tapping a tab should show dishes related to that category.


Dish List


Each dish card should display:


Dish Name


Short Description (Initially displayed)


Image


Button to Add/Remove the dish


A link/button labeled "Ingredient" to view ingredients


A "Read More" button that expands the dish description.


When the "Read More" button is clicked, the full description of the dish should be shown, and the button should change to "Read Less" for collapsing the description back. This feature should only reveal the complete description and hide any unnecessary placeholder or mock data.


Added dishes must be visually marked and included in the selected count.


Search Functionality


A search bar must be available at the top.


Should filter dishes based on dish name (case-insensitive).


The search must apply only within the selected meal category.


Dish Selection Summary


Show the count of selected dishes in each category tab.


Also show a total selected dish count at the bottom.


Display a Continue button (no navigation needed after that).


Ingredient Detail Screen


Clicking "Ingredient" on a dish should navigate to a new screen. This screen must display:


Dish name and a short description


Ingredient list with quantities (mock data)


The UI should be clean and match the mock design where possible.



Tech Constraints
Must use ReactJS.


Must use functional components and React Hooks.


No need for data persistence or local storage.


Use mock JSON data for dish and ingredient listings.


Navigation should be implemented using React Navigation.


