# CheckInSessionsApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**createCheckinSessionCheckinSessionsPost**](#createcheckinsessioncheckinsessionspost) | **POST** /checkin-sessions/ | Create Checkin Session|
|[**getCheckinSessionCheckinSessionsSessionSecretGet**](#getcheckinsessioncheckinsessionssessionsecretget) | **GET** /checkin-sessions/{session_secret} | Get Checkin Session|
|[**submitCheckinCheckinSessionsSessionSecretPost**](#submitcheckincheckinsessionssessionsecretpost) | **POST** /checkin-sessions/{session_secret} | Submit Checkin|

# **createCheckinSessionCheckinSessionsPost**
> CreateCheckinSessionResponse createCheckinSessionCheckinSessionsPost(createCheckinSessionRequest)


### Example

```typescript
import {
    CheckInSessionsApi,
    Configuration,
    CreateCheckinSessionRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new CheckInSessionsApi(configuration);

let createCheckinSessionRequest: CreateCheckinSessionRequest; //

const { status, data } = await apiInstance.createCheckinSessionCheckinSessionsPost(
    createCheckinSessionRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createCheckinSessionRequest** | **CreateCheckinSessionRequest**|  | |


### Return type

**CreateCheckinSessionResponse**

### Authorization

[OAuth2PasswordBearer](../README.md#OAuth2PasswordBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Successful Response |  -  |
|**422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getCheckinSessionCheckinSessionsSessionSecretGet**
> GetCheckinSessionResponse getCheckinSessionCheckinSessionsSessionSecretGet()


### Example

```typescript
import {
    CheckInSessionsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CheckInSessionsApi(configuration);

let sessionSecret: string; // (default to undefined)

const { status, data } = await apiInstance.getCheckinSessionCheckinSessionsSessionSecretGet(
    sessionSecret
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **sessionSecret** | [**string**] |  | defaults to undefined|


### Return type

**GetCheckinSessionResponse**

### Authorization

[OAuth2PasswordBearer](../README.md#OAuth2PasswordBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Successful Response |  -  |
|**422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **submitCheckinCheckinSessionsSessionSecretPost**
> any submitCheckinCheckinSessionsSessionSecretPost(submitCheckinRequest)


### Example

```typescript
import {
    CheckInSessionsApi,
    Configuration,
    SubmitCheckinRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new CheckInSessionsApi(configuration);

let sessionSecret: string; // (default to undefined)
let submitCheckinRequest: SubmitCheckinRequest; //

const { status, data } = await apiInstance.submitCheckinCheckinSessionsSessionSecretPost(
    sessionSecret,
    submitCheckinRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **submitCheckinRequest** | **SubmitCheckinRequest**|  | |
| **sessionSecret** | [**string**] |  | defaults to undefined|


### Return type

**any**

### Authorization

[OAuth2PasswordBearer](../README.md#OAuth2PasswordBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Successful Response |  -  |
|**422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

