//modified by prasanna-13/07/25
import React, { useState } from 'react';
import { Users, Plus, Edit, Trash2 } from 'lucide-react';
import { Customer } from '../types';

interface ManageCustomerProps {
  customers: Customer[];
  onAddCustomer: (customer: Omit<Customer, 'id' | 'createdAt'>) => void;
  onUpdateCustomer: (id: string, customer: Omit<Customer, 'id' | 'createdAt'>) => void;
  onDeleteCustomer: (id: string) => void;
}

export default function ManageCustomer({ customers, onAddCustomer, onUpdateCustomer, onDeleteCustomer }: ManageCustomerProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    dateOfBirth: '',
    panNumber: '',
    annualIncome: 0,
    accountNumber: '',
    generatedAccountNumber: '',
     accountType: 'savings',
  });

  // Generate account number
  const generateAccountNumber = () => {
    // Generate a unique 12-digit account number
    const bankCode = '001'; // Bank identifier
    const timestamp = Date.now().toString().slice(-6); // Last 6 digits of timestamp
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `${bankCode}${timestamp}${random}`;
  };

  // Generate account number only once when adding new customer
  const handleAddCustomer = () => {
    const newAccountNumber = generateAccountNumber();
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      dateOfBirth: '',
      panNumber: '',
      annualIncome: 0,
      accountNumber: newAccountNumber,
      generatedAccountNumber: newAccountNumber
    });
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Use the generated account number for new customers
    const customerData = {
      ...formData,
      accountNumber: formData.generatedAccountNumber || formData.accountNumber
    };
    
    if (editingCustomer) {
      // For existing customers, don't change the account number
      onUpdateCustomer(editingCustomer.id, {
        ...customerData,
        accountNumber: editingCustomer.accountNumber ,
        accountType: formData.accountType,
      });
      setEditingCustomer(null);
    } else {
      onAddCustomer(customerData);
    }
    
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      dateOfBirth: '',
      panNumber: '',
      annualIncome: 0,
      accountNumber: '',
      generatedAccountNumber: ''
    });
    setIsFormOpen(false);
  };

  const handleEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setFormData({
      firstName: customer.firstName,
      lastName: customer.lastName,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
      dateOfBirth: customer.dateOfBirth,
      panNumber: customer.panNumber,
      annualIncome: customer.annualIncome || 0,
      accountNumber: customer.accountNumber || '',
      accountType: customer.accountType || 'savings',
      generatedAccountNumber: customer.accountNumber || '' // Store existing number
    });
    setIsFormOpen(true);
  };

  const handleCancel = () => {
    setIsFormOpen(false);
    setEditingCustomer(null);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      dateOfBirth: '',
      panNumber: '',
      annualIncome: 0,
      accountNumber: '',
      generatedAccountNumber: ''
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Users className="h-6 w-6 text-purple-600" />
          <h2 className="text-2xl font-bold text-gray-800">Manage Customers</h2>
        </div>
        <button
          onClick={handleAddCustomer}
          className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add Customer
        </button>
      </div>

      {isFormOpen && (
        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            {editingCustomer ? 'Edit Customer' : 'Add New Customer'}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
              <input
                type="text"
                required
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
              <input
                type="text"
                required
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
              <input
                type="date"
                required
                value={formData.dateOfBirth}
                onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">PAN Number</label>
              <input
                type="text"
                required
                pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}"
                title="Please enter a valid PAN number (e.g., ABCDE1234F)"
                value={formData.panNumber}
                onChange={(e) => setFormData({ ...formData, panNumber: e.target.value.toUpperCase() })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="ABCDE1234F"
              />
            </div>
            <div>
  <label className="block text-sm font-medium text-gray-700 mb-1">Account Type</label>
  <select
    required
    value={formData.accountType}
    onChange={(e) => setFormData({ ...formData, accountType: e.target.value })}
    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
  >
    <option value="savings">Savings</option>
    <option value="current">Current</option>
  </select>
</div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Account Number</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  readOnly={!editingCustomer} // Only editable when editing existing customer
                  value={formData.generatedAccountNumber || formData.accountNumber}
                  onChange={(e) => editingCustomer && setFormData({ ...formData, accountNumber: e.target.value })}
                  className={`w-full px-3 py-2 border border-gray-300 rounded-lg ${
                    editingCustomer 
                      ? 'focus:ring-2 focus:ring-purple-500' 
                      : 'bg-gray-100 text-gray-600 cursor-not-allowed'
                  }`}
                  placeholder="Auto-generated"
                />
                {!editingCustomer && (
                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded font-medium">
                      Auto-Generated
                    </span>
                  </div>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {editingCustomer 
                  ? 'Account number is permanent and cannot be changed for existing customers' 
                  : 'Account number is auto-generated once and used throughout the system'
                }
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Annual Income (₹)</label>
              <input
                type="number"
                required
                min="0"
                step="1000"
                value={formData.annualIncome}
                onChange={(e) => setFormData({ ...formData, annualIncome: parseFloat(e.target.value) || 0 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Enter annual income"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <textarea
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                rows={3}
              />
            </div>
            <div className="md:col-span-2 flex gap-3">
              <button
                type="submit"
                className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                {editingCustomer ? 'Update Customer' : 'Add Customer'}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {customers.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No customers registered yet. Add your first customer to get started.</p>
        ) : (
          customers.map((customer) => (
            <div key={customer.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <div className="flex justify-between items-start">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 flex-1">
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {customer.firstName} {customer.lastName}
                    </h3>
                    <p className="text-sm text-gray-600">PAN: {customer.panNumber}</p>
                    {customer.accountNumber && (
                      <p className="text-sm text-blue-600">Account: {customer.accountNumber}</p>
                    )}
                    <p className="text-sm text-gray-500 capitalize">
  Type: {customer.accountType}
</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-600">{customer.email}</p>
                    <p className="text-sm text-gray-600">{customer.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">{customer.address}</p>
                    <p className="text-sm text-gray-600">DOB: {new Date(customer.dateOfBirth).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-green-600">
                      Annual Income: ₹{(customer.annualIncome || 0).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => handleEdit(customer)}
                    className="p-2 text-purple-600 hover:bg-purple-100 rounded-lg transition-colors"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onDeleteCustomer(customer.id)}
                    className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

