// moke api link
const apiUrl = 'https://691a0ad69ccba073ee94b2d2.mockapi.io/phonebook';
let editID=""
let allContactsData = []  //to store searchData


const addContactForm = document.getElementById("addContactForm")
const contactList = document.getElementById("allContacts")
const searchInput = document.getElementById("searchInput")  

//contact submit

addContactForm.addEventListener("submit", async (e) => {
     let operation=document.getElementById("btnsubmit").innerHTML
    e.preventDefault()
    if(operation == "Add Contact"){
    //js object -new contact
    const newContact = {
        name: document.getElementById("name").value.trim(),
        number: document.getElementById("phone").value.trim()
    }

    //covert to JSON and send POST request to API
    try {
        const response = await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newContact)
        })
        if (response.ok) {
            addContactForm.reset()
            fetchPhonebook()
        }
    } catch (error) {
        console.error("Error adding contact:", error)
    }
} else{
    const updatedData = {
        name: document.getElementById("name").value.trim(),
        number: document.getElementById("phone").value.trim()

}
 document.getElementById("name").value=""
document.getElementById("phone").value=""
document.getElementById("btnsubmit").innerHTML="Add Contact"

try {
     const apiUrlForUser='http://691a0ad69ccba073ee94b2d2.mockapi.io/phonebook/'+editID
    const response = await fetch(apiUrlForUser, {
      method: 'PUT', 
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(updatedData)
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    fetchPhonebook()
  } catch (error) {
    console.error('❌ Error updating data:', error.message);
  }
    
}
})

//load all contacts

const fetchPhonebook = async () => {
    try {
        const response = await fetch(apiUrl)
        const data = await response.json()

        allContactsData = data   // IMPORTANT

        displayContacts(data)
    } catch (error) {
        console.error(error)
    }
}

// function to access all contacts
const displayContacts = (contacts) => {
    contactList.innerHTML = ""
    let tableContents = ""
    if (contacts.length === 0) {
        document.getElementById("allContacts").innerHTML = "No numbers added yet......"
    }
    else {
        contacts.forEach(cont => {
            tableContents += `<tr>
                        <td>${cont.name}</td>
                        <td>${cont.number}</td>
                          <td><button class="btn btn-warning" onclick="getDetails('${cont.id}', '${cont.name}', '${cont.number}')">EDIT</button></td>
                          <td><button class="btn btn-danger" onclick="DeleteContact('${cont.id}')">DELETE</button></td>
                        </tr>`
        });
        document.getElementById("allContacts").innerHTML = tableContents
    }
    if (contacts.length === 0) {
    contactList.innerHTML = `
        <tr>
            <td colspan="4" class="text-center text-danger fw-bold">
                No matching contacts found...
            </td>
        </tr>
    `;
    return;
}
}

//function to access particular contact

const getDetails = (UserId,name,number) => {
   
    document.getElementById("name").value = name;
    document.getElementById("phone").value = number;btnsubmit
     document.getElementById("btnsubmit").innerHTML="UPDATE"
     editID=UserId;


}

//function to delete selected contact
const DeleteContact =async(UserId) => {
  
  const apiUserDelete='http://691a0ad69ccba073ee94b2d2.mockapi.io/phonebook/'+UserId
    console.log(apiUserDelete)
    try {
        const response = await fetch(apiUserDelete, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`Failed to delete. Status: ${response.status}`);
        }

        const result = await response.json();
        console.log(`Deleted successfully:`, result);
        fetchPhonebook()
    } catch (error) {
        console.error("Error deleting data:", error.message);
    }

}

//function to search contact by name or number
const SearchData = () => {
    const searchText = searchInput.value.toLowerCase();

    const filtered = allContactsData.filter(contact =>
        contact.name.toLowerCase().includes(searchText) ||
        contact.number.toLowerCase().includes(searchText)
    )
    document.getElementById("searchInput").value=""
    displayContacts(filtered);
    
}

fetchPhonebook()