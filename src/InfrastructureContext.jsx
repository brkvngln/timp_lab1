import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const InfrastructureContext = createContext();

export const InfrastructureProvider = ({ children }) => {
  const [objects, setObjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // load all objects
  const load_objects = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('http://localhost:5000/infrastructures');
      setObjects(response.data);
    } catch (err) {
      setError(`load error: ${err.message}`);
      console.error('error:', err);
    } finally {
      setLoading(false);
    }
  };

  // get one object by id
  const get_object = async (id) => {
    try {
      const response = await axios.get(`http://localhost:5000/infrastructures/${id}`);
      return response.data;
    } catch (err) {
      setError(`load error: ${err.message}`);
      console.error('error:', err);
      throw err;
    }
  };

  // create new object
  const add_object = async (data) => {
    setError(null);
    try {
      const response = await axios.post('http://localhost:5000/infrastructures', data);
      setObjects([...objects, response.data]);
      return response.data;
    } catch (err) {
      setError(`create error: ${err.message}`);
      console.error('error:', err);
      throw err;
    }
  };

  // update object
  const edit_object = async (id, data) => {
    setError(null);
    try {
      const response = await axios.put(`http://localhost:5000/infrastructures/${id}`, data);
      setObjects(
        objects.map((obj) => (obj.id === id ? response.data : obj))
      );
      return response.data;
    } catch (err) {
      setError(`update error: ${err.message}`);
      console.error('error:', err);
      throw err;
    }
  };

  // delete object
  const delete_object = async (id) => {
    setError(null);
    try {
      const response = await axios.delete(`http://localhost:5000/infrastructures/${id}`);
      setObjects(objects.filter((obj) => obj.id !== id));
      return response.data;
    } catch (err) {
      if(err.response && err.response.status === 404) { setObjects(objects.filter((obj) => String(obj.id) !== String(id))); return; } setError(`delete error: ${err.message}`);
      console.error('error:', err);
      throw err;
    }
  };

  // load on start
  useEffect(() => {
    load_objects();
  }, []);

  const value = {
    objects,
    loading,
    error,
    load_objects,
    get_object,
    add_object,
    edit_object,
    delete_object,
  };

  return <InfrastructureContext.Provider value={value}>{children}</InfrastructureContext.Provider>;
};

export const useInfrastructure = () => {
  const context = useContext(InfrastructureContext);
  if (!context) {
    throw new Error('useInfrastructure needs InfrastructureProvider');
  }
  return context;
};
