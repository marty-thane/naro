# EventsApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**createEventEventsPost**](#createeventeventspost) | **POST** /events/ | Create Event|
|[**getAttendedEventsEventsAttendedGet**](#getattendedeventseventsattendedget) | **GET** /events/attended | Get Attended Events|
|[**getOrganizedEventDetailsEventsOrganizedEventIdGet**](#getorganizedeventdetailseventsorganizedeventidget) | **GET** /events/organized/{event_id} | Get Organized Event Details|
|[**getOrganizedEventsEventsOrganizedGet**](#getorganizedeventseventsorganizedget) | **GET** /events/organized | Get Organized Events|

# **createEventEventsPost**
> any createEventEventsPost(createEventRequest)


### Example

```typescript
import {
    EventsApi,
    Configuration,
    CreateEventRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new EventsApi(configuration);

let createEventRequest: CreateEventRequest; //

const { status, data } = await apiInstance.createEventEventsPost(
    createEventRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createEventRequest** | **CreateEventRequest**|  | |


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

# **getAttendedEventsEventsAttendedGet**
> GetAttendedEventsResponse getAttendedEventsEventsAttendedGet()


### Example

```typescript
import {
    EventsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new EventsApi(configuration);

const { status, data } = await apiInstance.getAttendedEventsEventsAttendedGet();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**GetAttendedEventsResponse**

### Authorization

[OAuth2PasswordBearer](../README.md#OAuth2PasswordBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Successful Response |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getOrganizedEventDetailsEventsOrganizedEventIdGet**
> GetOrganizedEventDetailsResponse getOrganizedEventDetailsEventsOrganizedEventIdGet()


### Example

```typescript
import {
    EventsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new EventsApi(configuration);

let eventId: number; // (default to undefined)

const { status, data } = await apiInstance.getOrganizedEventDetailsEventsOrganizedEventIdGet(
    eventId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **eventId** | [**number**] |  | defaults to undefined|


### Return type

**GetOrganizedEventDetailsResponse**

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

# **getOrganizedEventsEventsOrganizedGet**
> GetOrganizedEventsResponse getOrganizedEventsEventsOrganizedGet()


### Example

```typescript
import {
    EventsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new EventsApi(configuration);

const { status, data } = await apiInstance.getOrganizedEventsEventsOrganizedGet();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**GetOrganizedEventsResponse**

### Authorization

[OAuth2PasswordBearer](../README.md#OAuth2PasswordBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Successful Response |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

