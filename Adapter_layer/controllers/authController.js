import * as AuthService from '../services/authService.js';
import * as UserModel from '../../Auth_System/models/UserModel.js';

export const registerStudent = async (req, res) => {
    const {firstName, lastName, dob, course, major, status, email, password, address} = req.body;

    console.log('Received request body:', JSON.stringify(req.body, null, 2));
    console.log('Extracted fields:', {firstName, lastName, dob, course, major, status, email, password});

    // Validate required fields before processing
    if (!firstName || !lastName) {
        return res.status(400).json({
            success: false,
            error: 'firstName and lastName are required'
        });
    }

    try {
        // STEP 1 UNAHIN: I-save sa Auth_System database para ma-check kung duplicate
        console.log('Step 1: Calling UserModel.createUser (Checking for duplicates)...');
        const userProfile = {
            name: firstName + ' ' + lastName,
            birthdate: dob,
            address: address || 'N/A',
            program: course + ' ' + major,
            studentStatus: status
        };
        const dbResult = await UserModel.createUser(userProfile, email, password);
        console.log('✓ Database result:', dbResult);

        // STEP 2 SUSUNOD: Kung successful sa database (hindi duplicate), saka lang i-send sa Legacy
        console.log('Step 2: Calling authService.registerStudent...');
        const studentProfile = {
            firstName,
            lastName,
            dob,
            course,
            major,
            status,
            email,
            password,
            address
        };
        const legacyResult = await AuthService.registerStudent(studentProfile);
        console.log('✓ Legacy system response:', legacyResult);

        res.status(201).json({
            success: true,
            message: {
                legacy: legacyResult,
                database: 'Account created successfully'
            }
        });
    } catch (error) {
        // Kapag duplicate ang email, DITO agad siya babagsak. Ligtas ang Legacy API!
        console.error('❌ Registration error:', error.message);
        res.status(error.statusCode || 500).json({
            success: false,
            error: error.message || 'Internal Server Error'
        });
    }
};
