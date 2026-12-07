import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchContacts } from "../../redux/contactsSlice";

import ContactForm from "../ContactForm/ContactForm";
import ContactList from "../ContactList/ContactList";
import SearchBox from "../SearchBox/SearchBox";

import css from "./App.module.css";

const App = () => {
  const dispatch = useDispatch();

  const isLoading = useSelector(
    (state) => state.contacts.isLoading
  );

  const error = useSelector(
    (state) => state.contacts.error
  );

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <div className={css.container}>
      <h1>Phonebook</h1>

      <ContactForm />

      <h2>Contacts</h2>

      <SearchBox />

      {isLoading && <p>Loading...</p>}

      {error && <p>Error: {error}</p>}

      <ContactList />
    </div>
  );
};

export default App;
